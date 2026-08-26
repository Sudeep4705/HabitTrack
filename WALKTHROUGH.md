# Habit Tracker — Implementation Walkthrough

## Overview

This project is a full-stack Habit Tracker built using React, Node.js, Express, PostgreSQL, and Prisma.

Users can:

- Register and log in
- Create habits
- Check in for today
- Backfill missed previous dates
- View check-ins on a calendar
- Track current and longest streaks
- Prevent duplicate check-ins
- Prevent future check-ins

## Local-Day and Timezone Logic

Each user has an IANA timezone such as `Asia/Kolkata`.

The backend uses the user's timezone to determine the current local day instead of relying directly on the server's timezone.

The local date is calculated using:

```js
const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: user.timezone,
}).format(new Date());
