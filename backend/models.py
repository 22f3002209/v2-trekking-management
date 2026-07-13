from datetime import datetime

from .extensions import db


# User Model
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    role = db.Column(db.String(20), nullable=False)  # admin / staff / trekker
    age = db.Column(db.Integer)
    gender = db.Column(db.String(20))
    contact = db.Column(db.String(15))
    experience = db.Column(db.Integer) # for staff
    emergency_contact = db.Column(db.String(15)) # for trekkers
    emergency_contact_relation = db.Column(db.String(100)) # for trekkers
    is_active = db.Column(db.Boolean, default=True, nullable=False)
    created_on = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

# Relationships
    assigned_treks = db.relationship(
        "Trek",
        backref="staff",
        foreign_keys="Trek.assigned_staff_id"
    )

    bookings = db.relationship(
        "Booking",
        backref="trekker",
        cascade="all, delete-orphan"
    )

    histories_as_staff = db.relationship(
        "TrekHistory",
        foreign_keys="TrekHistory.staff_id",
        backref="staff",
        cascade="all, delete-orphan"
    )

    histories_as_trekker = db.relationship(
        "TrekHistory",
        foreign_keys="TrekHistory.trekker_id",
        backref="trekker",
        cascade="all, delete-orphan"
    )


# Trek Model
class Trek(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    location = db.Column(db.String(150), nullable=False)
    difficulty = db.Column(db.String(20), nullable=False)
    duration = db.Column(db.Integer, nullable=False)
    total_slots = db.Column(db.Integer, nullable=False)
    available_slots = db.Column(db.Integer, nullable=False)
    description = db.Column(db.Text)
    start_date = db.Column(db.Date, nullable=False)
    end_date = db.Column(db.Date, nullable=False)
    status = db.Column(db.String(20), default="Pending", nullable=False)
    created_on = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    assigned_staff_id = db.Column(
        db.Integer,
        db.ForeignKey("user.id"),
        nullable=False
    )

# Relationships
    bookings = db.relationship(
        "Booking",
        backref="trek",
        cascade="all, delete-orphan"
    )

    histories = db.relationship(
        "TrekHistory",
        backref="trek",
        cascade="all, delete-orphan"
    )


# Booking Model
class Booking(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    booking_date = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    status = db.Column(db.String(20), default="Booked", nullable=False)
    payment_status = db.Column(db.String(20), default="Pending", nullable=False)
    trekker_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)

    trek_id = db.Column(
        db.Integer,
        db.ForeignKey("trek.id"),
        nullable=False
    )

# Relationship
    history = db.relationship(
        "TrekHistory",
        backref="booking",
        uselist=False,
        cascade="all, delete-orphan"
    )


# TrekHistory Model
class TrekHistory(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    completed_on = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    feedback = db.Column(db.Text)
    rating = db.Column(db.Integer)

    booking_id = db.Column(
        db.Integer,
        db.ForeignKey("booking.id"),
        unique=True,
        nullable=False
    )

    trekker_id = db.Column(
        db.Integer,
        db.ForeignKey("user.id"),
        nullable=False
    )

    trek_id = db.Column(
        db.Integer,
        db.ForeignKey("trek.id"),
        nullable=False
    )

    staff_id = db.Column(
        db.Integer,
        db.ForeignKey("user.id"),
        nullable=False
    )