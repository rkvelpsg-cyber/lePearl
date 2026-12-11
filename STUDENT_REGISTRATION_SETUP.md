# Student Registration Setup Guide

## Overview

The student registration form (`/student-registration`) now stores submissions to Supabase as the **primary method**, with optional email notifications as a secondary feature.

## Key Features

- ✅ **Supabase storage** — All registrations are persisted automatically
- ✅ **Email notifications** — Paid enrolments report whether the student and admin emails were accepted by the configured mail provider
- ✅ **Graceful degradation** — Registration succeeds even if email fails or is unconfigured
- ✅ **Course selection** — 13 courses available (NET, MPPSC, UPHESC, interviews, etc.)
- ✅ **Form validation** — Name, qualification, course, phone, email

## Required Setup

### 1. Run the Database Migration

Once you have Supabase credentials configured, run the migration:

```bash
# Using Supabase CLI (if installed)
supabase db push

# Or manually: Copy the SQL from supabase/migrations/20260426_create_student_registrations.sql
# and run it in the Supabase SQL Editor
```

This creates the `student_registrations` table with:

- `id` (UUID, primary key)
- `full_name` (text)
- `qualification` (text)
- `course` (text)
- `phone` (text)
- `email` (text)
- `created_at` (timestamp)
- `status` (defaults to 'pending')

### 2. Configure Email Notifications

To receive email notifications when students register, add one of these to your `.env.local`:

**Option A: Gmail (Recommended)**

```bash
GMAIL_USER=your-gmail@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
REGISTRATION_EMAIL_FROM=your-email@lepearl.com
REGISTRATION_ADMIN_EMAIL=admin@lepearleducation.com
```

Get your Gmail app password:

1. Enable 2FA on your Google account
2. Go to https://myaccount.google.com/apppasswords
3. Select "Mail" and "Windows Computer"
4. Copy the 16-character password

**Option B: Generic SMTP**

```bash
SMTP_HOST=mail.example.com
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
REGISTRATION_EMAIL_FROM=noreply@lepearl.com
REGISTRATION_ADMIN_EMAIL=admin@lepearleducation.com
```

For production paid enrolments, configure one mail provider in the deployment
environment. Without it, payment and registration still complete, but neither
notification can be sent. The API response reports `accepted`,
`not_configured`, or `failed` separately for the admin and student. `accepted`
means the mail provider accepted the message; it does not guarantee inbox
delivery. Ask the student to check Spam/Junk, and do not ask them to pay again
if a notification fails.

## How It Works

1. Student fills form at `/student-registration`
2. Form validates all fields (name, qualification, course, phone, email)
3. **PRIMARY**: Data is stored in Supabase `student_registrations` table
   - If this fails → error displayed to user
   - If this succeeds → registration is complete
4. **SECONDARY**: When configured, email is sent to the admin and (for paid
   enrolment) to the student
   - If email is not configured or sending fails → the registration remains
     complete, the failure is logged, and paid enrolment returns per-recipient
     email status with support guidance
   - If the mail provider accepts the messages → paid enrolment reports that
     status and advises checking Spam/Junk if mail is not visible

## Accessing Registrations

### In Supabase Dashboard

1. Go to https://supabase.com → your project
2. Tables → `student_registrations`
3. View, filter, and export all submissions

### Viewing Emails

When email is configured, admin notifications go to `REGISTRATION_ADMIN_EMAIL`
(defaults to `admin@lepearleducation.com`). Paid enrolments also send the student
their registration and payment details. Admin notifications include:

- Student name, qualification, selected course
- Contact number and email
- Submission timestamp
- Reply-to set to student's email for easy follow-up

## Troubleshooting

**Issue**: "Unable to validate username right now. Please try again."

- Inspect the request to `/api/student-registration?username=...` in the
  browser Network panel. It should return JSON, not an HTML page.
- Run the local site with `npm run dev`, which uses Webpack: the Turbopack
  development server has returned 404 HTML pages for registration API routes.
- If an existing development server was started before this configuration
  change, restart it, then refresh the registration page and retry.
- For a 500 JSON response, check the server's username availability error log,
  the Supabase service-role configuration, and the username migrations for
  `profiles` and `student_registrations`. Do not bypass duplicate-username checks.

**Issue**: "Registration could not be stored. Please try again."

- Check: Supabase environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
- Check: Migration has been run (`student_registrations` table exists)
- Check: RLS policies allow public insert

**Issue**: Form submits but student doesn't see success

- Check browser console for fetch errors
- Check server logs for exceptions

**Issue**: Paid enrolment email not received

- Check the API response's `emailDelivery` statuses and server logs for
  `[student-registration]` mail errors
- Confirm `GMAIL_USER` and `GMAIL_APP_PASSWORD` (or all SMTP settings) are set
  in the production deployment environment, not only in `.env.local`
- Check Spam/Junk and verify the configured sender account can send mail
- Do not repeat payment; use the registration record to provide enrollment
  details manually if delivery failed

## Form Link

Add this link to your login portal or anywhere you want to drive registrations:

```
https://your-domain.com/student-registration
```

Current link on login-portal: "New student? ... register here"
