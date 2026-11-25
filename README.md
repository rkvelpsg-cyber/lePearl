# LePearl NET English Exam Preparation Website

This project is a modern CMS-based website for a NET English exam coaching centre, built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Stack

- Next.js 16
- TypeScript
- Tailwind CSS 4
- Decap CMS (Git-based CMS admin)

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## CMS editing

- CMS admin path: `/admin`
- CMS config: `public/admin/config.yml`
- Site content file: `content/site.json`

Update the homepage sections from the CMS UI or by editing `content/site.json` directly.

## Build checks

```bash
npm run lint
npm run build
```

## PGT faculty handover

PGT now routes to **Dr Prem Shankar Pandey**, batch **PGT-Pandey-A**.
TGT and PGT + TGT retain their existing assignments.

Before deploying this mapping, apply
`supabase/migrations/20261030_reassign_pgt_batch_to_pandey.sql` to the database.
The migration creates a separate PGT course and PGT-Pandey-A batch if missing,
or verifies that an existing target batch has the expected course and faculty.
The existing PGT-TGT-Sadhana-A batch linked to TGT (production batch 86) is
left unchanged. No existing students or academic content are transferred.
The migration is transactional and repeatable; it fails explicitly on missing
or ambiguous faculty records, duplicate courses/batches, and conflicting targets.
Deploy only after confirming the new batch and faculty assignment in the database.
Future PGT enrollment routing uses this separate batch; moving existing students
requires a separately reviewed transfer.

## Faculty MCQ CSV import

Manual question entry remains available. To add questions in bulk:

1. Open **Faculty Dashboard > Mock Tests > Create New Test** and enter the
   batch, title, total marks, time limit, schedule, and negative marking as usual.
2. Create the draft, or open **Questions** on an existing draft MCQ test.
3. In **Bulk import MCQ questions**, download the CSV template, replace its
   sample questions, and save the spreadsheet as **CSV UTF-8**.
4. Select the CSV, check the question count, marks, and preview, then select
   **Import Questions**. Invalid files report the offending row before saving.
5. Review the imported questions, adjust **Details > Total Marks** if needed,
   then publish using the existing Publish button.

Required columns (order may vary):
`question_text,option_a,option_b,option_c,option_d,correct_option,marks`.
Question text and all four options are required. Correct answers must be
`A`, `B`, `C`, or `D` (case-insensitive); marks must be positive whole numbers.
Commas, line breaks, and quotes inside fields must follow standard CSV quoting
(quote the field and double embedded quotes). Blank rows are ignored.

Files up to 5 MB are supported, including tests with 100 or more questions.
Import appends questions in CSV order after the existing questions; it never
replaces existing questions or changes test details. All questions are inserted
in a single database operation, so a failed insert does not leave a partially
imported file. A successful import clears the preview to prevent accidental
repeat imports. Re-uploading the same file will append it again.
Unpublish a published test before importing. Descriptive tests are unchanged.

## Student registration email setup

The student registration flow is available at `/student-registration` and submits through `/api/student-registration`.

Configure one of these email options in your environment before using the form:

```bash
GMAIL_USER=your-gmail-address
GMAIL_APP_PASSWORD=your-gmail-app-password
REGISTRATION_EMAIL_FROM=optional-from-address
REGISTRATION_ADMIN_EMAIL=admin@lepearleducation.com
```

Or use a generic SMTP server:

```bash
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
REGISTRATION_EMAIL_FROM=optional-from-address
REGISTRATION_ADMIN_EMAIL=admin@lepearleducation.com
```

Admin registration notifications are sent to `REGISTRATION_ADMIN_EMAIL`
(defaults to `admin@lepearleducation.com`). Paid enrollments also send a
confirmation to the student's email address.

## Faculty registration notification setup

The faculty registration flow is available at `/faculty-registration` and submits through `/api/faculty-registration`.

The admin notification recipient is `admin@lepearleducation.com`, but that is not the SMTP provider login. To actually send confirmations, configure one email provider and one WhatsApp provider in `.env.local`:

```bash
# Email provider options
GMAIL_USER=your-gmail-address
GMAIL_APP_PASSWORD=your-gmail-app-password
REGISTRATION_EMAIL_FROM=optional-from-address

# Or use a generic SMTP server
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
REGISTRATION_EMAIL_FROM=optional-from-address

# WhatsApp provider options
WHATSAPP_WEBHOOK_URL=your-whatsapp-webhook-url
# Or use Twilio WhatsApp
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
```

### Local webhook testing (optional)

For local end-to-end testing without an external provider, this project includes a test receiver at `/api/whatsapp-webhook`.

Set these in `.env.local`:

```bash
WHATSAPP_WEBHOOK_URL=http://localhost:3000/api/whatsapp-webhook
WHATSAPP_WEBHOOK_AUTH_TOKEN=your-local-webhook-token
```

Then restart the dev server and submit the faculty registration form. If successful, the server log prints a `[whatsapp-webhook] payload received` entry.

If these variables are not set, faculty registration will still save successfully, but email and WhatsApp confirmations will not be delivered.

## Redesign flow updates (May 2026)

The following client-requested flow changes are now available:

- All courses hub: `/all-courses`
- Paid enrolment + free registration split: `/student-registration`
  - Free mode deep-link: `/student-registration?mode=free`
- Faculty registration form: `/faculty-registration`
- Faculty registration API: `/api/faculty-registration`

### Paid enrolment flow

- Includes username, case-sensitive password, auto-generated registration number.
- Enforces mandatory consent checkboxes for Terms, Privacy and Refund.
- Supports Pearlian eligibility flag and optional books add-on in payment summary.

### Free registration flow

- Lightweight 5-field form for PYQ/demo access.
- Existing PYQ registration gates now route to free mode.

### Course page UI changes

- Sticky left quick-link panel is available across course pages.
- Demo Class CTA routes to free registration mode.
- Enroll CTA on course pages keeps users on-page and scrolls to enrollment.

## Layout coverage

The homepage follows the provided sample layout order:

1. Header/menu
2. Course slider banners
3. PYQ blocks
4. Video testimonials
5. Mission + qualifications + photo
6. Faculty members
7. Why choose section
8. Team details
9. Books slider
10. Mock test slider
11. Footer with FAQs + calendar block
