# TrekMate - Trekking Management Application V2

TrekMate is a web application developed as part of the Modern Application Development II (MAD-II) course at IIT Madras.

The application helps manage trekking activities by providing separate dashboards for Admin, Trek Staff, and Trekkers. It allows admins to manage treks and staff, staff members to handle assigned treks, and trekkers to book and participate in treks.

## Technologies Used

- Flask
- Vue.js
- Bootstrap
- SQLite
- Redis
- Celery
- Flask-Mail

## Features

### Admin
- Admin login
- Dashboard with statistics
- Create, edit and delete treks
- Add and manage trek staff
- Assign staff to treks
- Manage trekkers
- Search users, staff and treks
- View bookings and trekking history
- Monthly activity report through email

### Trek Staff
- Login
- View assigned treks
- Update trek status and available slots
- View participants
- Mark treks as completed

### Trekker
- Register and login
- View available treks
- Search and filter treks
- Book and cancel treks
- View bookings
- View trekking history
- Export trekking history as CSV

## Backend Jobs

- Daily email reminder for upcoming treks
- Monthly admin activity report through email
- CSV export of trekking history using Celery

## Performance

- Redis caching is used for frequently accessed data.
- Celery and Redis are used for background jobs.

## Project Structure

```
backend/
frontend/
instance/
app.py
requirements.txt
README.md
```

## How to Run

### 1. Create Virtual Environment

```bash
python -m venv .venv
```

### 2. Activate Virtual Environment

Windows

```bash
.venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Start Redis Server

```bash
redis-server
```

### 5. Start Celery Worker

```bash
python -m celery -A app.celery worker --pool=solo --loglevel=info
```

### 6. Start Celery Beat

```bash
python -m celery -A app.celery beat --loglevel=info
```

### 7. Run Flask Application

```bash
python app.py
```

The application will be available at:

```
http://127.0.0.1:5000
```

---

Developed as part of the IIT Madras BS Degree Program - Modern Application Development II.
