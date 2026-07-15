from functools import wraps

from flask import Blueprint, request, jsonify, session

from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime

from backend.extensions import db
from backend.extensions import cache
from backend.models import User, Trek, Booking, TrekHistory
from backend.tasks import daily_trek_reminder, monthly_admin_report, export_trek_history_csv


from sqlalchemy import or_


# Blueprint
routes_bp = Blueprint("routes", __name__)

# =================================================
# Helper Functions
# =================================================

# Login Required
def login_required(f):

    @wraps(f)
    def decorated_function(*args, **kwargs):

        if not get_current_user():

            session.clear()

            return jsonify({
                "success": False,
                "message": "Please login first."
            }), 401

        return f(*args, **kwargs)

    return decorated_function


# Role Based Access Control
def role_required(role):

    def decorator(f):

        @wraps(f)
        def decorated_function(*args, **kwargs):

            if session.get("role") != role:
                return jsonify({
                    "success": False,
                    "message": "Unauthorized Access."
                }), 403

            return f(*args, **kwargs)

        return decorated_function

    return decorator


# Get Logged-in User
def get_current_user():

    user_id = session.get("user_id")

    if not user_id:
        return None

    user = db.session.get(User, user_id)

    if not user:
        return None

    if not user.is_active:
        return None

    return user

# Get Current Logged-in User
@routes_bp.route("/api/me", methods=["GET"])
def current_user():

    # Get logged-in user
    user = get_current_user()

    if not user:

        session.clear()

        return jsonify({
            "logged_in": False
        }), 200

    # Return user details
    return jsonify({

        "logged_in": True,

        "id": user.id,

        "name": user.name,

        "email": user.email,

        "role": user.role

    }), 200


# =================================================
# AUTHENTICATION
# =================================================

# Register Trekker
@routes_bp.route("/register", methods=["POST"])
def register():

    # Get data from request
    data = request.get_json()

    # Check if request data is received
    if not data:
        return jsonify({
            "success": False,
            "message": "No data received."
        }), 400

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")
    age = data.get("age")
    gender = data.get("gender")
    contact = data.get("contact")
    emergency_contact = data.get("emergency_contact")
    emergency_contact_relation = data.get("emergency_contact_relation")

    # Validate required fields
    if not all([
        name,
        email,
        password,
        age,
        gender,
        contact,
        emergency_contact,
        emergency_contact_relation
    ]):
        return jsonify({
            "success": False,
            "message": "All fields are required."
        }), 400

    # Check if email already exists
    existing_user = User.query.filter_by(email=email).first()

    if existing_user:
        return jsonify({
            "success": False,
            "message": "Email already registered."
        }), 409

    # Create new trekker
    new_user = User(
        name=name,
        email=email,
        password=generate_password_hash(password),
        role="trekker",
        age=age,
        gender=gender,
        contact=contact,
        emergency_contact=emergency_contact,
        emergency_contact_relation=emergency_contact_relation,
        is_active=True
    )

    # Save into database
    db.session.add(new_user)
    db.session.commit()

    cache.clear()

    # Registration successful
    return jsonify({
        "success": True,
        "message": "Registration successful."
    }), 201

# Login
@routes_bp.route("/login", methods=["POST"])
def login():

    # Get data from request
    data = request.get_json()

    # Check if request data is received
    if not data:
        return jsonify({
            "success": False,
            "message": "No data received."
        }), 400

    email = data.get("email")
    password = data.get("password")

    # Validate required fields
    if not all([email, password]):
        return jsonify({
            "success": False,
            "message": "Email and Password are required."
        }), 400

    # Check if user exists
    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({
            "success": False,
            "message": "Invalid Email or Password."
        }), 401

    # Check password
    if not check_password_hash(user.password, password):
        return jsonify({
            "success": False,
            "message": "Invalid Email or Password."
        }), 401

    # Check account status
    if not user.is_active:
        return jsonify({
            "success": False,
            "message": "Your account has been deactivated."
        }), 403

    # Create session
    session["user_id"] = user.id
    session["role"] = user.role
    session["name"] = user.name

    # Login successful
    return jsonify({
        "success": True,
        "message": "Login successful.",
        "role": user.role,
        "name": user.name
    }), 200

# Logout
@routes_bp.route("/logout", methods=["POST"])
@login_required
def logout():

    # Clear session
    session.clear()

    # Logout successful
    return jsonify({
        "success": True,
        "message": "Logged out successfully."
    }), 200


# =================================================
# ROUTES FOR ADMIN
# =================================================

# Admin Dashboard
@routes_bp.route("/admin/dashboard", methods=["GET"])
@login_required
@role_required("admin")
@cache.cached(timeout=120)
def admin_dashboard():

    # Count total treks
    total_treks = Trek.query.count()

    # Count total staff
    total_staff = User.query.filter_by(role="staff").count()

    # Count total trekkers
    total_trekkers = User.query.filter_by(role="trekker").count()

    # Count total bookings
    total_bookings = Booking.query.count()

    # Return dashboard data
    return jsonify({
        "success": True,
            "total_treks": total_treks,
            "total_staff": total_staff,
            "total_trekkers": total_trekkers,
            "total_bookings": total_bookings
    }), 200

# Search
@routes_bp.route("/admin/search", methods=["GET"])
@login_required
@role_required("admin")
def search():

    # Get keyword
    keyword = request.args.get("keyword", "").strip()

    treks = []
    staff = []
    trekkers = []

    if keyword:

        # Search Treks
        treks = Trek.query.filter(
            or_(
                Trek.name.ilike(f"%{keyword}%"),
                Trek.id.cast(db.String).ilike(f"%{keyword}%")
            )
        ).all()

        # Search Staff
        staff = User.query.filter(
            User.role == "staff",
            or_(
                User.name.ilike(f"%{keyword}%"),
                User.id.cast(db.String).ilike(f"%{keyword}%")
            )
        ).all()

        # Search Trekkers
        trekkers = User.query.filter(
            User.role == "trekker",
            or_(
                User.name.ilike(f"%{keyword}%"),
                User.id.cast(db.String).ilike(f"%{keyword}%")
            )
        ).all()

    return jsonify({

        "success": True,

        "treks": [

            {
                "id": trek.id,
                "name": trek.name,
                "location": trek.location,
                "difficulty": trek.difficulty,
                "status": trek.status,
                "assigned_staff": trek.staff.name
            }

            for trek in treks

        ],

        "staff": [

            {
                "id": member.id,
                "name": member.name,
                "email": member.email,
                "experience": member.experience,
                "is_active": member.is_active
            }

            for member in staff

        ],

        "trekkers": [

            {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "contact": user.contact,
                "is_active": user.is_active
            }

            for user in trekkers

        ]

    }), 200


# View Trek History
@routes_bp.route("/admin/history", methods=["GET"])
@login_required
@role_required("admin")
@cache.cached(timeout=180)
def view_history():

    histories = TrekHistory.query.order_by(
        TrekHistory.completed_on.desc()
    ).all()

    history_list = []

    for history in histories:

        history_list.append({

            "id": history.id,

            "trek_name": history.trek.name,

            "trekker_name": history.trekker.name,

            "staff_name": history.staff.name,

            "completed_on": history.completed_on.strftime("%Y-%m-%d"),

        })

    return jsonify({

        "success": True,

        "history": history_list

    }), 200

# View History Details
@routes_bp.route("/admin/history/<int:history_id>", methods=["GET"])
@login_required
@role_required("admin")
def history_details(history_id):

    history = db.session.get(TrekHistory, history_id)

    if not history:

        return jsonify({

            "success": False,

            "message": "History record not found."

        }),404

    return jsonify({

        "success":True,

        "history":{

            "id":history.id,

            "trek_name":history.trek.name,

            "location":history.trek.location,

            "difficulty":history.trek.difficulty,

            "trekker_name":history.trekker.name,

            "trekker_email": history.trekker.email,

            "staff_name":history.staff.name,

            "staff_email":history.staff.email,

            "duration": history.trek.duration,

            "completed_on":history.completed_on.strftime("%Y-%m-%d"),

        }

    }),200

# _________Scheduled Jobs_________

# Daily Reminder
@routes_bp.route("/admin/test-reminder")
@login_required
@role_required("admin")
def test_reminder():

    daily_trek_reminder.delay()

    return jsonify({
        "success": True,
        "message": "Reminder task started."
    }), 200

# Monthly Report
@routes_bp.route("/admin/test-report")
@login_required
@role_required("admin")
def test_report():

    monthly_admin_report.delay()

    return jsonify({
        "success": True,
        "message": "Monthly report generation started."
    }), 200

# _________About Staff_________

# Add Staff
@routes_bp.route("/admin/add_staff", methods=["POST"])
@login_required
@role_required("admin")
def add_staff():

    # Get data from request
    data = request.get_json()

    # Check if request data is received
    if not data:
        return jsonify({
            "success": False,
            "message": "No data received."
        }), 400

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")
    age = data.get("age")
    gender = data.get("gender")
    contact = data.get("contact")
    experience = data.get("experience")

    # Validate required fields
    if not all([
        name,
        email,
        password,
        age,
        gender,
        contact,
        experience
    ]):
        return jsonify({
            "success": False,
            "message": "All fields are required."
        }), 400

    # Check if email already exists
    existing_user = User.query.filter_by(email=email).first()

    if existing_user:
        return jsonify({
            "success": False,
            "message": "Email already exists."
        }), 409

    # Create new staff
    new_staff = User(
        name=name,
        email=email,
        password=generate_password_hash(password),
        role="staff",
        age=age,
        gender=gender,
        contact=contact,
        experience=experience,
        is_active=True
    )

    # Save into database
    db.session.add(new_staff)
    db.session.commit()

    cache.clear()

    # Staff added successfully
    return jsonify({
        "success": True,
        "message": "Staff added successfully."
    }), 201

# Manage Staff
@routes_bp.route("/admin/staff", methods=["GET"])
@login_required
@role_required("admin")
@cache.cached(timeout=300)
def manage_staff():

    # Get all staff
    staff_members = User.query.filter_by(role="staff").all()

    # Convert staff objects into JSON
    staff_list = []

    for staff in staff_members:

        staff_list.append({
            "id": staff.id,
            "name": staff.name,
            "email": staff.email,
            "age": staff.age,
            "gender": staff.gender,
            "contact": staff.contact,
            "experience": staff.experience,
            "is_active": staff.is_active,
            "created_on": staff.created_on.strftime("%Y-%m-%d")
        })

    # Return all staff
    return jsonify({
        "success": True,
        "staff": staff_list
    }), 200

# View Staff Details
@routes_bp.route("/admin/staff/<int:staff_id>", methods=["GET"])
@login_required
@role_required("admin")
def staff_details(staff_id):

    # Get staff details
    staff = db.session.get(User, staff_id)

    # Check if staff exists
    if not staff or staff.role != "staff":
        return jsonify({
            "success": False,
            "message": "Staff not found."
        }), 404

    # Return staff details
    return jsonify({
        "success": True,
        "staff": {
            "id": staff.id,
            "name": staff.name,
            "email": staff.email,
            "age": staff.age,
            "gender": staff.gender,
            "contact": staff.contact,
            "experience": staff.experience,
            "is_active": staff.is_active,
            "created_on": staff.created_on.strftime("%Y-%m-%d")
        }
    }), 200

# Edit Staff
@routes_bp.route("/admin/edit_staff/<int:staff_id>", methods=["PUT"])
@login_required
@role_required("admin")
def edit_staff(staff_id):

    # Get staff details
    staff = db.session.get(User, staff_id)

    # Check if staff exists
    if not staff or staff.role != "staff":
        return jsonify({
            "success": False,
            "message": "Staff not found."
        }), 404

    # Get data from request
    data = request.get_json()

    # Check if request data is received
    if not data:
        return jsonify({
            "success": False,
            "message": "No data received."
        }), 400

    # Update staff details
    staff.name = data.get("name", staff.name)
    staff.age = data.get("age", staff.age)
    staff.gender = data.get("gender", staff.gender)
    staff.contact = data.get("contact", staff.contact)
    staff.experience = data.get("experience", staff.experience)

    # Save changes
    db.session.commit()

    cache.clear()

    # Return response
    return jsonify({
        "success": True,
        "message": "Staff updated successfully."
    }), 200

# Activate / Deactivate Staff
@routes_bp.route("/admin/toggle_staff_status/<int:staff_id>", methods=["PATCH"])
@login_required
@role_required("admin")
def toggle_staff_status(staff_id):

    # Get staff details
    staff = db.session.get(User, staff_id)

    # Check if staff exists
    if not staff or staff.role != "staff":
        return jsonify({
            "success": False,
            "message": "Staff not found."
        }), 404

    # Toggle account status
    staff.is_active = not staff.is_active

    # Save changes
    db.session.commit()

    cache.clear()

    # Return response
    return jsonify({
        "success": True,
        "message": "Staff status updated successfully.",
        "is_active": staff.is_active
    }), 200


# _________About Trek_________

# Add Trek
@routes_bp.route("/admin/add_trek", methods=["POST"])
@login_required
@role_required("admin")
def add_trek():

    # Get data from request
    data = request.get_json()

    # Check if request data is received
    if not data:
        return jsonify({
            "success": False,
            "message": "No data received."
        }), 400

    name = data.get("name")
    location = data.get("location")
    difficulty = data.get("difficulty")
    duration = data.get("duration")
    total_slots = data.get("total_slots")
    description = data.get("description")
    start_date = data.get("start_date")
    end_date = data.get("end_date")
    assigned_staff_id = data.get("assigned_staff_id")

    # Validate required fields
    if not all([
        name,
        location,
        difficulty,
        duration,
        total_slots,
        start_date,
        end_date,
        assigned_staff_id
    ]):
        return jsonify({
            "success": False,
            "message": "All required fields are mandatory."
        }), 400

    # Convert dates
    try:
        start_date = datetime.strptime(start_date, "%Y-%m-%d").date()
        end_date = datetime.strptime(end_date, "%Y-%m-%d").date()

    except ValueError:
        return jsonify({
            "success": False,
            "message": "Invalid date format. Use YYYY-MM-DD."
        }), 400

    # Validate dates
    if start_date > end_date:
        return jsonify({
            "success": False,
            "message": "Start date cannot be after end date."
        }), 400

    # Validate total slots
    if int(total_slots) <= 0:
        return jsonify({
            "success": False,
            "message": "Total slots must be greater than zero."
        }), 400

    # Check assigned staff
    staff = db.session.get(User, assigned_staff_id)

    if not staff:
        return jsonify({
            "success": False,
            "message": "Assigned staff not found."
        }), 404

    if staff.role != "staff":
        return jsonify({
            "success": False,
            "message": "Selected user is not a staff member."
        }), 400

    if not staff.is_active:
        return jsonify({
            "success": False,
            "message": "Selected staff account is inactive."
        }), 400

    # Check staff availability
    overlapping_trek = Trek.query.filter(
        Trek.assigned_staff_id == assigned_staff_id,
        Trek.start_date <= end_date,
        Trek.end_date >= start_date
    ).first()

    if overlapping_trek:
        return jsonify({
            "success": False,
            "message": "Staff is already assigned to another trek during these dates."
        }), 409

    # Create new trek
    new_trek = Trek(
        name=name,
        location=location,
        difficulty=difficulty,
        duration=int(duration),
        total_slots=int(total_slots),
        available_slots=int(total_slots),
        description=description,
        start_date=start_date,
        end_date=end_date,
        assigned_staff_id=assigned_staff_id,
        status="Pending"
    )

    # Save into database
    db.session.add(new_trek)
    db.session.commit()

    cache.clear()

    # Trek created successfully
    return jsonify({
        "success": True,
        "message": "Trek created successfully."
    }), 201

# Edit Trek
@routes_bp.route("/admin/edit_trek/<int:trek_id>", methods=["PUT"])
@login_required
@role_required("admin")
def edit_trek(trek_id):

    # Get trek
    trek = db.session.get(Trek, trek_id)

    # Check if trek exists
    if not trek:
        
        return jsonify({
            "success": False,
            "message": "Trek not found."
        }), 404
    
    # Completed trek cannot be edited
    if trek.status == "Completed":

        return jsonify({
            "success": False,
            "message": "Completed trek cannot be modified."
        }), 400

    # Get data from request
    data = request.get_json()

    # Check if request data is received
    if not data:
        return jsonify({
            "success": False,
            "message": "No data received."
        }), 400

    name = data.get("name")
    location = data.get("location")
    difficulty = data.get("difficulty")
    duration = data.get("duration")
    total_slots = data.get("total_slots")
    description = data.get("description")
    start_date = data.get("start_date")
    end_date = data.get("end_date")
    assigned_staff_id = data.get("assigned_staff_id")
    status = data.get("status")

    # Validate trek status
    allowed_status = [
        "Pending",
        "Approved",
        "Open",
        "Closed",
        "Completed"
    ]

    if status not in allowed_status:

        return jsonify({
            "success": False,
            "message": "Invalid trek status."
        }), 400

    # Validate required fields
    if not all([
        name,
        location,
        difficulty,
        duration,
        total_slots,
        start_date,
        end_date,
        assigned_staff_id,
        status
    ]):
        return jsonify({
            "success": False,
            "message": "All required fields are mandatory."
        }), 400

    # Convert dates
    try:
        start_date = datetime.strptime(start_date, "%Y-%m-%d").date()
        end_date = datetime.strptime(end_date, "%Y-%m-%d").date()

    except ValueError:
        return jsonify({
            "success": False,
            "message": "Invalid date format. Use YYYY-MM-DD."
        }), 400

    # Validate dates
    if start_date > end_date:
        return jsonify({
            "success": False,
            "message": "Start date cannot be after end date."
        }), 400

    # Validate total slots
    if int(total_slots) <= 0:
        return jsonify({
            "success": False,
            "message": "Total slots must be greater than zero."
        }), 400

    # Check assigned staff
    staff = db.session.get(User, assigned_staff_id)

    if not staff:
        return jsonify({
            "success": False,
            "message": "Assigned staff not found."
        }), 404

    if staff.role != "staff":
        return jsonify({
            "success": False,
            "message": "Selected user is not a staff member."
        }), 400

    if not staff.is_active:
        return jsonify({
            "success": False,
            "message": "Selected staff account is inactive."
        }), 400

    # Check staff availability
    overlapping_trek = Trek.query.filter(
        Trek.assigned_staff_id == assigned_staff_id,
        Trek.id != trek.id,
        Trek.start_date <= end_date,
        Trek.end_date >= start_date
    ).first()

    if overlapping_trek:
        return jsonify({
            "success": False,
            "message": "Staff is already assigned to another trek during these dates."
        }), 409

    # Prevent total slots from becoming less than booked slots
    booked_slots = Booking.query.filter_by(
        trek_id=trek.id,
        status="Booked"
    ).count()

    if int(total_slots) < booked_slots:
        return jsonify({
            "success": False,
            "message": f"Total slots cannot be less than {booked_slots} booked participants."
        }), 400

    # Update available slots
    trek.available_slots = int(total_slots) - booked_slots

    # Update trek details
    trek.name = name
    trek.location = location
    trek.difficulty = difficulty
    trek.duration = int(duration)
    trek.total_slots = int(total_slots)
    trek.description = description
    trek.start_date = start_date
    trek.end_date = end_date
    trek.assigned_staff_id = assigned_staff_id
    trek.status = status

    # Save changes
    db.session.commit()

    cache.clear()

    # Return response
    return jsonify({
        "success": True,
        "message": "Trek updated successfully."
    }), 200

# Manage Treks
@routes_bp.route("/admin/treks", methods=["GET"])
@login_required
@role_required("admin")
@cache.cached(timeout=300)
def manage_treks():

    # Get all treks
    treks = Trek.query.order_by(Trek.start_date).all()

    trek_list = []

    # Prepare trek data
    for trek in treks:

        trek_list.append({
            "id": trek.id,
            "name": trek.name,
            "location": trek.location,
            "difficulty": trek.difficulty,
            "duration": trek.duration,
            "total_slots": trek.total_slots,
            "available_slots": trek.available_slots,
            "start_date": trek.start_date.strftime("%Y-%m-%d"),
            "end_date": trek.end_date.strftime("%Y-%m-%d"),
            "status": trek.status,
            "assigned_staff": trek.staff.name
        })

    # Return all treks
    return jsonify({
        "success": True,
        "treks": trek_list
    }), 200

# View Trek Details
@routes_bp.route("/admin/trek/<int:trek_id>", methods=["GET"])
@login_required
@role_required("admin")
def admin_trek_details(trek_id):

    # Get trek details
    trek = db.session.get(Trek, trek_id)

    # Check if trek exists
    if not trek:
        return jsonify({
            "success": False,
            "message": "Trek not found."
        }), 404

    # Count total bookings
    total_bookings = Booking.query.filter_by(trek_id=trek.id).count()

    # Count booked trekkers
    booked_count = Booking.query.filter_by(
        trek_id=trek.id,
        status="Booked"
    ).count()

    # Count cancelled bookings
    cancelled_count = Booking.query.filter_by(
        trek_id=trek.id,
        status="Cancelled"
    ).count()

    # Count completed bookings
    completed_count = Booking.query.filter_by(
        trek_id=trek.id,
        status="Completed"
    ).count()

    # Return trek details
    return jsonify({
        "success": True,
        "trek": {
            "id": trek.id,
            "name": trek.name,
            "location": trek.location,
            "difficulty": trek.difficulty,
            "duration": trek.duration,
            "description": trek.description,
            "total_slots": trek.total_slots,
            "available_slots": trek.available_slots,
            "start_date": trek.start_date.strftime("%Y-%m-%d"),
            "end_date": trek.end_date.strftime("%Y-%m-%d"),
            "status": trek.status,
            "assigned_staff_id": trek.staff.id,
            "assigned_staff": trek.staff.name,
            "total_bookings": total_bookings,
            "booked_count": booked_count,
            "cancelled_count": cancelled_count,
            "completed_count": completed_count
        }
    }), 200

# Delete Trek
@routes_bp.route("/admin/delete_trek/<int:trek_id>", methods=["DELETE"])
@login_required
@role_required("admin")
def delete_trek(trek_id):

    # Get trek
    trek = db.session.get(Trek, trek_id)

    # Check if trek exists
    if not trek:
        return jsonify({
            "success": False,
            "message": "Trek not found."
        }), 404
    
    if trek.status == "Completed":
        return jsonify({
            "success": False,
            "message": "Completed trek cannot be deleted."
        }), 400

    # Check if bookings exist
    booking_exists = Booking.query.filter_by(
        trek_id=trek.id
    ).first()

    if booking_exists:
        return jsonify({
            "success": False,
            "message": "Cannot delete trek because bookings already exist."
        }), 400

    # Delete trek
    db.session.delete(trek)
    db.session.commit()

    cache.clear()

    # Return response
    return jsonify({
        "success": True,
        "message": "Trek deleted successfully."
    }), 200


# _________About Users_________

# Manage Users
@routes_bp.route("/admin/users", methods=["GET"])
@login_required
@role_required("admin")
@cache.cached(timeout=300)
def manage_users():

    # Get all trekkers
    users = User.query.filter_by(role="trekker").all()

    user_list = []

    # Prepare user data
    for user in users:

        user_list.append({
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "age": user.age,
            "gender": user.gender,
            "contact": user.contact,
            "is_active": user.is_active,
            "created_on": user.created_on.strftime("%Y-%m-%d")
        })

    # Return all users
    return jsonify({
        "success": True,
        "users": user_list
    }), 200

# View User Details
@routes_bp.route("/admin/user/<int:user_id>", methods=["GET"])
@login_required
@role_required("admin")
def user_details(user_id):

    # Get user
    user = db.session.get(User, user_id)

    # Check if user exists
    if not user or user.role != "trekker":
        return jsonify({
            "success": False,
            "message": "User not found."
        }), 404

    # Count bookings
    total_bookings = Booking.query.filter_by(
        trekker_id=user.id
    ).count()

    # Count completed treks
    completed_treks = Booking.query.filter_by(
        trekker_id=user.id,
        status="Completed"
    ).count()

    # Return user details
    return jsonify({
        "success": True,
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "age": user.age,
            "gender": user.gender,
            "contact": user.contact,
            "emergency_contact": user.emergency_contact,
            "emergency_contact_relation": user.emergency_contact_relation,
            "is_active": user.is_active,
            "created_on": user.created_on.strftime("%Y-%m-%d"),
            "total_bookings": total_bookings,
            "completed_treks": completed_treks
        }
    }), 200

# Activate / Deactivate User
@routes_bp.route("/admin/toggle_user_status/<int:user_id>", methods=["PATCH"])
@login_required
@role_required("admin")
def toggle_user_status(user_id):

    # Get user
    user = db.session.get(User, user_id)

    # Check if user exists
    if not user or user.role != "trekker":
        return jsonify({
            "success": False,
            "message": "User not found."
        }), 404

    # Update status
    user.is_active = not user.is_active

    # Save changes
    db.session.commit()

    cache.clear()

    # Return response
    return jsonify({
        "success": True,
        "message": "User status updated successfully.",
        "is_active": user.is_active
    }), 200



# _________About Bookings_________

# View All Bookings
@routes_bp.route("/admin/bookings", methods=["GET"])
@login_required
@role_required("admin")
@cache.cached(timeout=300)
def manage_bookings():

    bookings = Booking.query.order_by(
        Booking.booking_date.desc()
    ).all()

    booking_list = []

    for booking in bookings:

        booking_list.append({

            "id": booking.id,

            "trekker_name": booking.trekker.name,

            "trek_name": booking.trek.name,

            "booking_date": booking.booking_date.strftime("%Y-%m-%d"),

            "status": booking.status,

        })

    return jsonify({

        "success": True,

        "bookings": booking_list

    }), 200

# View Booking Details
@routes_bp.route("/admin/booking/<int:booking_id>", methods=["GET"])
@login_required
@role_required("admin")
def booking_details(booking_id):

    booking = db.session.get(Booking, booking_id)

    if not booking:

        return jsonify({

            "success": False,

            "message": "Booking not found."

        }), 404

    return jsonify({

        "success": True,

        "booking": {

            "id": booking.id,

            "trekker_name": booking.trekker.name,

            "trekker_email": booking.trekker.email,

            "contact": booking.trekker.contact,

            "trek_name": booking.trek.name,

            "location": booking.trek.location,

            "difficulty": booking.trek.difficulty,

            "duration": booking.trek.duration,

            "staff": booking.trek.staff.name,

            "booking_date": booking.booking_date.strftime("%Y-%m-%d"),

            "status": booking.status,

        }

    }), 200


# Reports & Statistics
@routes_bp.route("/admin/reports", methods=["GET"])
@login_required
@role_required("admin")
@cache.cached(timeout=300)
def reports():

    total_treks = Trek.query.count()

    total_staff = User.query.filter_by(role="staff").count()

    total_trekkers = User.query.filter_by(role="trekker").count()

    total_bookings = Booking.query.count()

    completed_treks = Trek.query.filter_by(
        status="Completed"
    ).count()

    open_treks = Trek.query.filter_by(
        status="Open"
    ).count()

    cancelled_bookings = Booking.query.filter_by(
        status="Cancelled"
    ).count()

    completed_bookings = TrekHistory.query.count()

    popular_trek = db.session.query(
        Trek.name,
        db.func.count(Booking.id).label("count")
    ).join(Booking).group_by(
        Trek.id
    ).order_by(
        db.desc("count")
    ).first()

    return jsonify({

        "success":True,

        "reports":{

            "total_treks":total_treks,

            "total_staff":total_staff,

            "total_trekkers":total_trekkers,

            "total_bookings":total_bookings,

            "completed_treks":completed_treks,

            "open_treks":open_treks,

            "cancelled_bookings":cancelled_bookings,

            "completed_bookings":completed_bookings,

            "popular_trek":popular_trek.name if popular_trek else "N/A"

        }

    }),200



# =================================================
# ROUTES FOR STAFF
# =================================================

# Staff Dashboard
@routes_bp.route("/staff/dashboard", methods=["GET"])
@login_required
@role_required("staff")
def staff_dashboard():

    # Get logged-in staff
    current_user = get_current_user()

    # Get assigned treks
    treks = Trek.query.filter(
        Trek.assigned_staff_id == current_user.id,
        Trek.status.in_(["Approved", "Open", "Closed"])
    ).order_by(Trek.start_date).all()

    # Dashboard Statistics
    total_assigned_treks = len(treks)

    open_treks = Trek.query.filter_by(
        assigned_staff_id=current_user.id,
        status="Open"
    ).count()

    completed_treks = Trek.query.filter_by(
        assigned_staff_id=current_user.id,
        status="Completed"
    ).count()

    total_registered_trekkers = Booking.query.join(Trek).filter(
        Trek.assigned_staff_id == current_user.id,
        Booking.status.in_(["Booked", "Completed"])
    ).count()

    trek_list = []

    # Prepare trek data
    for trek in treks:

        registered_users = Booking.query.filter(
            Booking.trek_id == trek.id,
            Booking.status.in_(["Booked", "Completed"])
        ).count()

        trek_list.append({

            "id": trek.id,

            "name": trek.name,

            "location": trek.location,

            "difficulty": trek.difficulty,

            "duration": trek.duration,

            "total_slots": trek.total_slots,

            "available_slots": trek.available_slots,

            "registered_users": registered_users,

            "start_date": trek.start_date.strftime("%Y-%m-%d"),

            "end_date": trek.end_date.strftime("%Y-%m-%d"),

            "status": trek.status

        })

    # Return dashboard data
    return jsonify({

        "success": True,

        "staff_name": current_user.name,

        "total_assigned_treks": total_assigned_treks,

        "open_treks": open_treks,

        "completed_treks": completed_treks,

        "total_registered_trekkers": total_registered_trekkers,

        "treks": trek_list

    }), 200

# View Assigned Trek Details
@routes_bp.route("/staff/trek/<int:trek_id>", methods=["GET"])
@login_required
@role_required("staff")
def staff_trek_details(trek_id):

    current_user = get_current_user()

    trek = Trek.query.filter_by(
        id=trek_id,
        assigned_staff_id=current_user.id
    ).first()

    if not trek:

        return jsonify({
            "success": False,
            "message": "Trek not found."
        }), 404

    registered_count = Booking.query.filter(
        Booking.trek_id == trek.id,
        Booking.status.in_(["Booked", "Completed"])
    ).count()

    return jsonify({

        "success": True,

        "trek":{

            "id":trek.id,
            "name":trek.name,
            "location":trek.location,
            "difficulty":trek.difficulty,
            "duration":trek.duration,
            "description":trek.description,

            "total_slots":trek.total_slots,
            "available_slots":trek.available_slots,

            "registered_trekkers":registered_count,

            "status":trek.status,

            "start_date":trek.start_date.strftime("%Y-%m-%d"),
            "end_date":trek.end_date.strftime("%Y-%m-%d")

        }

    }),200

# Update Trek
@routes_bp.route("/staff/update_trek/<int:trek_id>", methods=["PUT"])
@login_required
@role_required("staff")
def update_trek(trek_id):

    current_user = get_current_user()

    trek = Trek.query.filter_by(
        id=trek_id,
        assigned_staff_id=current_user.id
    ).first()

    if not trek:

        return jsonify({
            "success": False,
            "message": "Trek not found."
        }), 404

    # Prevent updating completed trek
    if trek.status == "Completed":

        return jsonify({
            "success": False,
            "message": "Completed trek cannot be modified."
        }), 400

    data = request.get_json()

    if not data:

        return jsonify({
            "success": False,
            "message": "No data received."
        }), 400

    available_slots = data.get("available_slots")
    status = data.get("status")

    if available_slots is None or status is None:

        return jsonify({
            "success": False,
            "message": "Available slots and status are required."
        }), 400

    if int(available_slots) < 0:

        return jsonify({
            "success": False,
            "message": "Available slots cannot be negative."
        }), 400

    if int(available_slots) > trek.total_slots:

        return jsonify({
            "success": False,
            "message": "Available slots cannot exceed total slots."
        }), 400

    allowed_status = [
        "Open",
        "Closed",
        "Completed"
    ]

    if status not in allowed_status:

        return jsonify({
            "success": False,
            "message": "Invalid status."
        }), 400
    
    # Validate status flow
    current_status = trek.status

    valid_transitions = {

        "Approved": ["Open"],

        "Open": ["Closed"],

        "Closed": ["Completed"],

        "Completed": []

    }

    if status != current_status:

        if status not in valid_transitions[current_status]:

            return jsonify({
                "success": False,
                "message": f"Trek can only be changed from '{current_status}' to {', '.join(valid_transitions[current_status]) or 'no further status'}."
            }), 400

    # Update trek
    trek.available_slots = int(available_slots)
    trek.status = status

    # If trek is completed
    if status == "Completed":

        bookings = Booking.query.filter_by(
            trek_id=trek.id,
            status="Booked"
        ).all()

        for booking in bookings:

            # Mark booking completed
            booking.status = "Completed"

            # Avoid duplicate history
            existing_history = TrekHistory.query.filter_by(
                booking_id=booking.id
            ).first()

            if not existing_history:

                history = TrekHistory(

                    booking_id=booking.id,

                    trekker_id=booking.trekker_id,

                    trek_id=trek.id,

                    staff_id=current_user.id

                )

                db.session.add(history)

    db.session.commit()

    cache.clear()

    return jsonify({
        "success": True,
        "message": "Trek updated successfully."
    }), 200

# View Participants
@routes_bp.route("/staff/participants/<int:trek_id>", methods=["GET"])
@login_required
@role_required("staff")
def participants(trek_id):

    current_user = get_current_user()

    trek = Trek.query.filter_by(
        id=trek_id,
        assigned_staff_id=current_user.id
    ).first()

    if not trek:

        return jsonify({
            "success":False,
            "message":"Trek not found."
        }),404

    # Show only completed participants for completed treks
    if trek.status == "Completed":

        bookings = Booking.query.filter_by(
            trek_id=trek.id,
            status="Completed"
        ).all()

    # Show current bookings for ongoing treks
    else:

        bookings = Booking.query.filter_by(
            trek_id=trek.id,
            status="Booked"
        ).all()

    participant_list=[]

    for booking in bookings:

        participant_list.append({

            "booking_id":booking.id,

            "trekker_id":booking.trekker.id,

            "name":booking.trekker.name,

            "email":booking.trekker.email,

            "contact":booking.trekker.contact

        })

    return jsonify({
        "success":True,
        "participants":participant_list
    }),200

# View Participant Details
@routes_bp.route("/staff/participant/<int:trekker_id>", methods=["GET"])
@login_required
@role_required("staff")
def participant_details(trekker_id):

    # Get logged-in staff
    current_user = get_current_user()

    # Check whether the participant belongs to any trek assigned to this staff
    booking = Booking.query.join(Trek).filter(
        Booking.trekker_id == trekker_id,
        Booking.status.in_(["Booked", "Completed"]),
        Trek.assigned_staff_id == current_user.id
    ).first()

    if not booking:
        return jsonify({
            "success": False,
            "message": "Participant not found."
        }), 404

    # Get participant details
    trekker = booking.trekker

    # Return participant details
    return jsonify({
        "success": True,
        "participant": {
            "id": trekker.id,
            "name": trekker.name,
            "email": trekker.email,
            "age": trekker.age,
            "gender": trekker.gender,
            "contact": trekker.contact,
            "emergency_contact": trekker.emergency_contact,
            "emergency_contact_relation": trekker.emergency_contact_relation
        }
    }), 200


# Staff History
@routes_bp.route("/staff/history", methods=["GET"])
@login_required
@role_required("staff")
def staff_history():

    current_user = get_current_user()

    completed_treks = Trek.query.filter_by(
        assigned_staff_id=current_user.id,
        status="Completed"
    ).order_by(
        Trek.end_date.desc()
    ).all()

    history = []

    for trek in completed_treks:

        participants = Booking.query.filter(
            Booking.trek_id == trek.id,
            Booking.status == "Completed"
        ).count()

        history.append({

            "id": trek.id,

            "name": trek.name,

            "location": trek.location,

            "difficulty": trek.difficulty,

            "duration": trek.duration,

            "completed_on": trek.end_date.strftime("%Y-%m-%d"),

            "participants": participants

        })

    return jsonify({

        "success": True,

        "history": history

    }), 200



# =================================================
# ROUTES FOR TREKKER
# =================================================

# Trekker Dashboard
@routes_bp.route("/trekker/dashboard", methods=["GET"])
@login_required
@role_required("trekker")
@cache.cached(timeout=120)
def trekker_dashboard():

    # Get logged-in trekker
    current_user = get_current_user()

    # Get all open treks
    treks = Trek.query.filter_by(
        status="Open"
    ).order_by(Trek.start_date).all()

    trek_list = []

    # Prepare trek data
    for trek in treks:

        trek_list.append({

            "id": trek.id,
            "name": trek.name,
            "location": trek.location,
            "difficulty": trek.difficulty,
            "duration": trek.duration,
            "description": trek.description,

            "total_slots": trek.total_slots,
            "available_slots": trek.available_slots,

            "start_date": trek.start_date.strftime("%Y-%m-%d"),
            "end_date": trek.end_date.strftime("%Y-%m-%d"),

            "assigned_staff": trek.staff.name,

            "status": trek.status

        })

    return jsonify({
        "success": True,
        "trekker_name": current_user.name,
        "treks": trek_list
    }), 200

# My Profile
@routes_bp.route("/trekker/profile", methods=["GET"])
@login_required
@role_required("trekker")
def profile():

    current_user = get_current_user()

    return jsonify({

        "success": True,

        "profile":{

            "id": current_user.id,

            "name": current_user.name,

            "email": current_user.email,

            "age": current_user.age,

            "gender": current_user.gender,

            "contact": current_user.contact,

            "emergency_contact": current_user.emergency_contact,

            "emergency_contact_relation": current_user.emergency_contact_relation

        }

    }),200

# Edit Profile
@routes_bp.route("/trekker/profile", methods=["PUT"])
@login_required
@role_required("trekker")
def edit_profile():

    # Get logged-in user
    current_user = get_current_user()

    # Get data from request
    data = request.get_json()

    # Check if request data is received
    if not data:
        return jsonify({
            "success": False,
            "message": "No data received."
        }), 400

    name = data.get("name")
    age = data.get("age")
    gender = data.get("gender")
    contact = data.get("contact")
    emergency_contact = data.get("emergency_contact")
    emergency_contact_relation = data.get("emergency_contact_relation")

    # Validate required fields
    if not all([
        name,
        age,
        gender,
        contact,
        emergency_contact,
        emergency_contact_relation
    ]):
        return jsonify({
            "success": False,
            "message": "All fields are required."
        }), 400

    # Update profile
    current_user.name = name
    current_user.age = int(age)
    current_user.gender = gender
    current_user.contact = contact
    current_user.emergency_contact = emergency_contact
    current_user.emergency_contact_relation = emergency_contact_relation

    # Save changes
    db.session.commit()

    cache.clear()

    # Return response
    return jsonify({
        "success": True,
        "message": "Profile updated successfully."
    }), 200

# Search & Filter Treks
@routes_bp.route("/trekker/search", methods=["GET"])
@login_required
@role_required("trekker")
def search_treks():

    location = request.args.get("location")
    difficulty = request.args.get("difficulty")
    duration = request.args.get("duration")

    query = Trek.query.filter_by(status="Open")

    if location:
        query = query.filter(
            Trek.location.ilike(f"%{location}%")
        )

    if difficulty:
        query = query.filter_by(
            difficulty=difficulty
        )

    if duration:
        query = query.filter_by(
            duration=int(duration)
        )

    treks = query.order_by(Trek.start_date).all()

    trek_list = []

    for trek in treks:

        trek_list.append({

            "id": trek.id,
            "name": trek.name,
            "location": trek.location,
            "difficulty": trek.difficulty,
            "duration": trek.duration,
            "available_slots": trek.available_slots,
            "start_date": trek.start_date.strftime("%Y-%m-%d"),
            "end_date": trek.end_date.strftime("%Y-%m-%d"),
            "status": trek.status

        })

    return jsonify({
        "success": True,
        "treks": trek_list
    }), 200

# Trek Details
@routes_bp.route("/trekker/trek/<int:trek_id>", methods=["GET"])
@login_required
@role_required("trekker")
def trekker_trek_details(trek_id):

    trek = Trek.query.filter_by(
        id=trek_id,
        status="Open"
    ).first()

    if not trek:

        return jsonify({
            "success": False,
            "message": "Trek not found."
        }),404

    return jsonify({

        "success":True,

        "trek":{

            "id":trek.id,
            "name":trek.name,
            "location":trek.location,
            "difficulty":trek.difficulty,
            "duration":trek.duration,
            "description":trek.description,

            "total_slots":trek.total_slots,
            "available_slots":trek.available_slots,

            "start_date":trek.start_date.strftime("%Y-%m-%d"),
            "end_date":trek.end_date.strftime("%Y-%m-%d"),

            "assigned_staff":trek.staff.name,

            "status":trek.status

        }

    }),200

# Book Trek
@routes_bp.route("/trekker/book_trek/<int:trek_id>", methods=["POST"])
@login_required
@role_required("trekker")
def book_trek(trek_id):

    current_user = get_current_user()

    trek = db.session.get(Trek, trek_id)

    if not trek:

        return jsonify({
            "success": False,
            "message": "Trek not found."
        }),404

    if trek.status != "Open":

        return jsonify({
            "success": False,
            "message": "This trek is not open for booking."
        }),400

    if trek.available_slots <= 0:

        return jsonify({
            "success": False,
            "message": "No slots available."
        }),400

    # Prevent duplicate booking
    existing_booking = Booking.query.filter_by(
        trek_id=trek.id,
        trekker_id=current_user.id,
        status="Booked"
    ).first()

    if existing_booking:

        return jsonify({
            "success": False,
            "message": "You have already booked this trek."
        }),409
    
    # Prevent overlapping trek bookings
    booked_treks = (
        Trek.query
        .join(Booking)
        .filter(
            Booking.trekker_id == current_user.id,
            Booking.status == "Booked"
        )
        .all()
    )

    for booked_trek in booked_treks:

        if (
            trek.start_date <= booked_trek.end_date and
            trek.end_date >= booked_trek.start_date
        ):

            return jsonify({
                "success": False,
                "message": f"You have already booked another trek ({booked_trek.name}) during the same dates."
            }), 409

    booking = Booking(

        trekker_id=current_user.id,
        trek_id=trek.id,
        status="Booked"

    )

    trek.available_slots = trek.available_slots - 1

    db.session.add(booking)
    db.session.commit()

    cache.clear()

    return jsonify({
        "success": True,
        "message": "Trek booked successfully."
    }),201

# My Bookings
@routes_bp.route("/trekker/bookings", methods=["GET"])
@login_required
@role_required("trekker")
def my_bookings():

    current_user = get_current_user()

    bookings = Booking.query.filter_by(
        trekker_id=current_user.id
    ).order_by(
        Booking.booking_date.desc()
    ).all()

    booking_list = []

    for booking in bookings:

        booking_list.append({

            "booking_id": booking.id,

            "trek_name": booking.trek.name,

            "location": booking.trek.location,

            "booking_date": booking.booking_date.strftime("%Y-%m-%d"),

            "status": booking.status,

            "trek_status": booking.trek.status

        })

    return jsonify({

        "success": True,

        "bookings": booking_list

    }), 200

# Cancel Booking
@routes_bp.route("/trekker/cancel_booking/<int:booking_id>", methods=["PATCH"])
@login_required
@role_required("trekker")
def cancel_booking(booking_id):

    current_user = get_current_user()

    booking = Booking.query.filter_by(
        id=booking_id,
        trekker_id=current_user.id
    ).first()

    if not booking:

        return jsonify({
            "success": False,
            "message": "Booking not found."
        }),404

    if booking.status != "Booked":

        return jsonify({
            "success": False,
            "message": "Booking cannot be cancelled."
        }),400

    booking.status = "Cancelled"

    booking.trek.available_slots += 1

    db.session.commit()

    cache.clear()

    return jsonify({
        "success": True,
        "message": "Booking cancelled successfully."
    }),200

# Trekking History
@routes_bp.route("/trekker/history", methods=["GET"])
@login_required
@role_required("trekker")
def trekking_history():

    current_user = get_current_user()

    history = TrekHistory.query.filter_by(
        trekker_id=current_user.id
    ).all()

    history_list = []

    for trek in history:

        history_list.append({

            "trek_id": trek.trek.id,

            "trek_name": trek.trek.name,

            "location": trek.trek.location,

            "difficulty": trek.trek.difficulty,

            "duration": trek.trek.duration,

            "staff_name": trek.trek.staff.name,

            "completed_on": trek.completed_on.strftime("%Y-%m-%d"),

        })

    return jsonify({
        "success": True,
        "history": history_list
    }),200

# _________Export csv_________

@routes_bp.route("/trekker/export", methods=["POST"])
@login_required
@role_required("trekker")
def export_trek_history():

    current_user = get_current_user()

    export_trek_history_csv.delay(current_user.id)

    return jsonify({
        "success": True,
        "message": "CSV export started. You will receive it through email."
    }),200