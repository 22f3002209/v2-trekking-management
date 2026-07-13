import io
import csv

from datetime import datetime, date, timedelta

from flask_mail import Message

from backend.celery_app import celery
from backend.extensions import db, mail
from backend.models import Trek, Booking, User, TrekHistory

# ===========================
# Daily Reminder Task
# ===========================
@celery.task
def daily_trek_reminder():

    tomorrow = date.today() + timedelta(days=1)

    treks = Trek.query.filter_by(
        start_date=tomorrow,
        status="Open"
    ).all()

    print(f"Treks starting tomorrow : {len(treks)}")

    for trek in treks:

        bookings = Booking.query.filter_by(
            trek_id=trek.id,
            status="Booked"
        ).all()

        for booking in bookings:

            trekker = booking.trekker

            if not trekker or not trekker.email:
                continue

            msg = Message(

                subject="Trek Reminder",

                recipients=[trekker.email]

            )

            msg.body = f"""
Hello {trekker.name},

This is a reminder that your trek starts tomorrow.

Trek : {trek.name}

Location : {trek.location}

Start Date : {trek.start_date}

Duration : {trek.duration} Days

Have a safe and enjoyable trekking experience!

Trekmate
"""

            mail.send(msg)

            print(f"Reminder sent to {trekker.email}")

    return "Reminder Completed"


# ==========================================================
# Monthly Admin Report
# ==========================================================

@celery.task
def monthly_admin_report():

    print("=" * 60)
    print("Generating Monthly Admin Report...")
    print("=" * 60)

    # Calculate statistics
    total_treks = Trek.query.count()

    completed_treks = Trek.query.filter_by(
        status="Completed"
    ).count()

    active_treks = Trek.query.filter(
        Trek.status.in_(["Approved", "Open", "Closed"])
    ).count()

    total_bookings = Booking.query.count()

    cancelled_bookings = Booking.query.filter_by(
        status="Cancelled"
    ).count()

    completed_bookings = TrekHistory.query.count()

    total_participants = Booking.query.filter(
        Booking.status.in_(["Booked", "Completed"])
    ).count()

    average_participants = round(
        total_participants / total_treks,
        2
    ) if total_treks else 0

    # Find popular trek
    popular_trek = (
        db.session.query(
            Trek.name,
            db.func.count(Booking.id).label("participants")
        )
        .join(Booking)
        .group_by(Trek.id)
        .order_by(
            db.desc("participants")
        )
        .first()
    )

    if popular_trek:

        popular_name = popular_trek.name
        participant_count = popular_trek.participants

    else:

        popular_name = "N/A"
        participant_count = 0


    # HTML email
    html = f"""

    <h2 style="color:green;">
        TrekMate Monthly Activity Report
    </h2>

    <hr>

    <h3>📊 Trek Summary</h3>

    <ul>

        <li><b>Total Treks:</b> {total_treks}</li>

        <li><b>Completed Treks:</b> {completed_treks}</li>

        <li><b>Active Treks:</b> {active_treks}</li>

    </ul>

    <h3>🥾 Participant Summary</h3>

    <ul>

        <li><b>Total Participants:</b> {total_participants}</li>

        <li><b>Average Participants/Trek:</b> {average_participants}</li>

    </ul>

    <h3>🏔 Most Popular Trek</h3>

    <p>

        <b>{popular_name}</b>

        <br>

        Participants : {participant_count}

    </p>

    <h3>📋 Booking Summary</h3>

    <ul>

        <li><b>Total Bookings:</b> {total_bookings}</li>

        <li><b>Completed:</b> {completed_bookings}</li>

        <li><b>Cancelled:</b> {cancelled_bookings}</li>

    </ul>

    <hr>

    <p>

        Monthly Activity Report, Generated automatically by TrekMate

        <br>

        {datetime.now().strftime("%d %B %Y %I:%M %p")}

    </p>

    """

    # Send email
    admins = User.query.filter_by(
        role="admin"
    ).all()

    for admin in admins:

        if not admin.email:

            continue

        msg = Message(

            subject="TrekMate Monthly Report",

            recipients=[admin.email],

            html=html

        )

        mail.send(msg)
    
    print("Monthly Report Sent Successfully")

    return "Monthly Report Generated"

# ==========================================================
# Trek History CSV Export
# ==========================================================

@celery.task
def export_trek_history_csv(user_id):

    trekker = db.session.get(User, user_id)

    if not trekker:

        return "Trekker not found"

    histories = TrekHistory.query.filter_by(
        trekker_id=user_id
    ).all()

    output = io.StringIO()

    writer = csv.writer(output)

    # CSV Header
    writer.writerow([

        "User ID",
        "History ID",
        "Trek Name",
        "Location",
        "Duration (Days)",
        "Staff Name",
        "Booking Status",
        "Booking Date",
        "Completed Date"

    ])

    # CSV Data
    for history in histories:

        booking = history.booking
        trek = history.trek
        staff = history.staff

        writer.writerow([

            trekker.id,

            history.id,

            trek.name,

            trek.location,

            trek.duration,

            staff.name if staff else "N/A",

            booking.status,

            booking.booking_date.strftime("%d-%m-%Y"),

            history.completed_on.strftime("%d-%m-%Y")

        ])

    csv_data = output.getvalue()

    output.close()

    msg = Message(

        subject="Your Trek History CSV",

        recipients=[trekker.email]

    )

    msg.body = f"""
Hello {trekker.name},

Your Trek History CSV export is attached with this email.

Thank you for using TrekMate.

Happy Trekking!

Regards,
TrekMate Team
"""

    msg.attach(

        filename="trek_history.csv",

        content_type="text/csv",

        data=csv_data

    )

    mail.send(msg)

    print(f"CSV sent to {trekker.email}")

    return "CSV Export Completed"