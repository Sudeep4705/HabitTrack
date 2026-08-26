# Habit Tracker

A full-stack Habit Tracker application that allows users to create habits, check in for today or previous missed dates, and accurately track consecutive streaks based on their local timezone.

## Tech Stack

### Frontend
- React
- Tailwind CSS
- Axios
- React Calendar
- React Hook Form
- React Toastify

### Backend
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT / Cookie-based authentication

---

## Features

- User registration and login
- User-specific habits
- IANA timezone selection during registration
- Create new habits
- Calendar-based habit check-ins
- Check in for today
- Backfill missed dates
- Prevent future-date check-ins
- Prevent duplicate check-ins
- Current streak calculation
- Longest streak calculation
- Timezone-aware local-day logic
- Calendar visualization of completed check-ins
- Validation and meaningful error messages
- Secure password storage
- Prisma database migrations

---

## Project Structure

```text
HabitTrack/
│
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   │   └── HabitCalendar.jsx
│   │   │
│   │   ├── Pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   └── ...
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── user.route.js
│   │   │   └── habit.route.js
│   │   │
│   │   ├── utils/
│   │   │   └── streak.js
│   │   │
│   │   ├── middlewares/
│   │   │   └── verifyuser.middleware.js
│   │   │
│   │   └── ...
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   └── package.json
│
├── README.md
└── .gitignore
```

---

# Local-Day and Timezone Logic

Timezone handling is one of the main requirements of this application.

Each user registers with an IANA timezone, for example:

```text
Asia/Kolkata
America/New_York
Europe/London
Asia/Tokyo
```

The user's timezone is stored in the database.

When calculating the current local date, the backend uses the user's stored timezone instead of relying on the server's timezone.

For example:

```js
const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: user.timezone,
}).format(new Date());
```

This converts the current moment into the user's local calendar date.

For example, if the server is in a different timezone, the application still determines the correct day according to the user's timezone.

The streak calculation therefore works with **calendar days**, not elapsed hours.

---

# Check-in Logic

When a user selects a date from the calendar, the frontend converts the selected date into:

```text
YYYY-MM-DD
```

For example:

```text
2026-08-26
```

The frontend sends this local date to the backend:

```json
{
  "localDate": "2026-08-26"
}
```

The backend then validates the date against the user's current local date.

Future dates are rejected.

For example:

```text
Today: 2026-08-26

2026-08-27 → Rejected
2026-08-26 → Allowed
2026-08-25 → Allowed
```

This also allows users to backfill missed dates.

---

# Duplicate Check-in Prevention

A user cannot check in for the same habit on the same local date more than once.

The database uses a unique constraint:

```prisma
@@unique([habitId, localDate])
```

Therefore, if the user tries to check in twice for the same habit and date, the backend returns a conflict response:

```text
409 Conflict
```

with a meaningful message:

```text
You have already checked in for this date
```

---

# Streak Calculation

The application calculates two streak values:

### Current Streak

The current streak represents the number of consecutive local calendar days ending today.

For example:

```text
Aug 24  ✅
Aug 25  ✅
Aug 26  ✅

Current streak = 3
```

If there is a missed day:

```text
Aug 23  ✅
Aug 24  ❌
Aug 25  ✅
Aug 26  ✅

Current streak = 2
```

The missed day breaks the consecutive sequence.

### Longest Streak

The longest streak represents the largest number of consecutive check-in days in the user's complete history.

For example:

```text
Aug 20  ✅
Aug 21  ✅
Aug 22  ✅
Aug 23  ❌
Aug 24  ✅
Aug 25  ✅
Aug 26  ✅
```

The result is:

```text
Current streak = 3
Longest streak = 3
```

The streak calculation is based on **local calendar dates rather than elapsed hours**.

---

# API Endpoints

## Authentication

### Register

```http
POST /user/register
```

Creates a new user with:

- Email
- Password
- IANA timezone

Example timezone:

```text
Asia/Kolkata
```

### Login

```http
POST /user/login
```

Authenticates the user and establishes the authenticated session.

### Logout

```http
POST /user/logout
```

Logs the authenticated user out.

---

# Habit APIs

### Get Habits

```http
GET /habit/
```

Returns the authenticated user's habits.

The response includes:

- Habit information
- Check-ins
- Current streak
- Longest streak

Users can only access their own habits.

### Create Habit

```http
POST /habit/
```

Example request:

```json
{
  "name": "Study DSA"
}
```

Creates a habit for the authenticated user.

---

# Check-in API

### Create Check-in

```http
POST /habits/:habitId/check-ins
```

Example request:

```json
{
  "localDate": "2026-08-26"
}
```

The endpoint:

- Verifies the authenticated user
- Verifies ownership of the habit
- Validates the local date
- Prevents future dates
- Prevents duplicate check-ins
- Creates the check-in

---

# Important Files

## `backend/src/routes/habit.route.js`

Contains the main habit-related API logic, including:

- Creating habits
- Getting habits
- User ownership validation
- User timezone handling
- Future-date validation
- Loading check-ins
- Calculating streaks

---

## `backend/src/utils/streak.js`

Contains the streak calculation logic.

It calculates:

- Current streak
- Longest streak

The calculation operates on local calendar dates.

---

## `backend/src/middlewares/verifyuser.middleware.js`

Handles authentication and ensures that protected routes can only be accessed by authenticated users.

---

## `frontend/src/Components/HabitCalendar.jsx`

Handles the calendar UI, including:

- Date selection
- Displaying completed check-in dates
- Sending check-in requests
- Showing validation messages

---

## `frontend/src/Pages/Dashboard.jsx`

Handles:

- Loading the user's habits
- Displaying habits
- Showing current and longest streaks
- Creating habits
- Opening the habit calendar
- Logout

---

# Database Design

The application uses PostgreSQL with Prisma.

The main entities are:

```text
User
  │
  └── Habit
        │
        └── HabitCheckIn
```

A user can have multiple habits.

A habit can have multiple check-ins.

Each check-in belongs to exactly one habit.

The check-in date is unique for each habit.

---

# Validation

The application validates user input on both the frontend and backend where appropriate.

Examples include:

- Required email
- Password requirements
- Required timezone
- Required habit name
- Valid authenticated user
- Habit ownership
- Future-date check-in prevention
- Duplicate check-in prevention

Meaningful error messages are returned to the frontend and displayed to the user.

---

# Security

Passwords are stored securely using password hashing rather than storing plain-text passwords.

Protected habit and check-in endpoints require authentication.

Users can only access and modify their own habits.

Sensitive configuration such as database credentials and authentication secrets are stored in environment variables.

---

# Running the Project Locally

## Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Configure the required environment variables.

Run Prisma migrations:

```bash
npx prisma migrate dev
```

Start the backend:

```bash
npm run dev
```

---

## Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

---

# Environment Variables

The backend requires environment variables for configuration.

Example:

```env
DATABASE_URL="your-postgresql-connection-string"
JWT_SECRET="your-secret"
```

Do not commit the `.env` file to GitHub.

---

# Testing

The following scenarios were tested:

- User registration
- User login
- Creating habits
- Viewing user-specific habits
- Checking in for today
- Checking in for previous missed dates
- Duplicate check-in prevention
- Future-date prevention
- Consecutive streak calculation
- Longest streak calculation
- Multiple habits with independent streaks
- Calendar display of completed check-ins
- User-specific habit access

Example:

```text
Aug 24  ✅
Aug 25  ✅
Aug 26  ✅

Current streak: 3
Longest streak: 3
```

A missed local day correctly breaks the current streak.

---

# Design Decisions

The implementation focuses on the core requirements of the assignment without adding unnecessary features.

The most important design decision was to treat a habit check-in as a **local calendar date** rather than relying on elapsed hours.

The user's IANA timezone is stored with the user and used by the backend when determining the current local date.

This ensures that streaks remain correct even when users and servers operate in different timezones.

---

# Submission Walkthrough

The main areas to review in the project are:

1. User timezone registration
2. Authentication and protected routes
3. Habit creation
4. Calendar-based check-ins
5. Future-date and duplicate validation
6. Local-day calculation
7. Current streak calculation
8. Longest streak calculation
9. Database uniqueness constraint
10. Calendar visualization

The local-day logic can primarily be found in:

```text
backend/src/routes/habit.route.js
backend/src/utils/streak.js
```

The calendar and check-in UI can be found in:

```text
frontend/src/Components/HabitCalendar.jsx
```

---

# Conclusion

HabitTrack is a full-stack habit tracking application focused on reliable local-day check-ins and timezone-aware streak calculation.

The implementation prioritizes correctness, validation, user isolation, and maintainability while avoiding unnecessary features beyond the assignment requirements.