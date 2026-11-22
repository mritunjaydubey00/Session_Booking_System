# Developer Manual — Professional Problem-Solving MVP

## 1. Purpose and current scope

This manual describes the project as it is implemented in the repository today. The product is a public website for a professional problem-solving coaching service, with two ways to submit an enquiry and a private, password-protected admin area for reviewing enquiries and managing consultations.

The project is an MVP: enquiry intake, admin review, consultation records and optional email notifications are implemented. Report records can hold file metadata, but file upload and private file storage are not implemented. The application does not provide online payments, calendar synchronization, or automated appointment booking.

## 2. Technology and repository layout

- **Next.js 16.4 App Router** serves the public pages, admin pages, and server-side API routes.
- **React 19 and TypeScript** implement page and form interfaces.
- **Prisma 6** maps application data to a PostgreSQL database.
- **Neon PostgreSQL** is the intended hosted database provider; another PostgreSQL instance can be used if its connection settings are compatible.
- **Zod** validates public form payloads. **bcryptjs** verifies admin passwords and hashes the seeded password. **jose** signs and verifies admin session tokens. **Resend** sends optional enquiry emails.
- **Tailwind CSS 4** and the shared CSS in `src/app/globals.css` provide styling.

Important paths:

| Path | Responsibility |
| --- | --- |
| `src/app/` | Public routes, admin pages, root layout, styles, metadata routes |
| `src/app/api/` | Public and admin HTTP endpoints |
| `src/components/` | Shared site layout, public forms, admin shell |
| `src/lib/` | Prisma client, authentication, validation, email, rate limiting |
| `prisma/schema.prisma` | Database models, relationships, enums and indexes |
| `prisma/seed.ts` | Creates or updates the configured owner and starter service |
| `.env.example` | Names and examples of required and optional environment settings |

The `@/` import alias points to `src/` (configured in `tsconfig.json`).

## 3. Routes and user-facing areas

### Public website

The public pages are `/`, `/about`, `/services`, `/methodology`, `/testimonials`, `/faqs`, `/terms`, `/privacy`, `/contact`, and `/start`. The root layout wraps these pages in the shared site header and footer. Metadata, `robots.ts`, and `sitemap.ts` support search and sharing.

`/contact` presents direct contact details, an optional WhatsApp link, and the short enquiry form. `/start` presents the multi-step discovery questionnaire. These forms submit to different API routes, but both ultimately create an enquiry linked to a client and store submitted answers in a questionnaire response.

### Admin area

- `/admin/login` is the sign-in page.
- `/admin` is the dashboard, showing enquiry counts by status.
- `/admin/enquiries` lists enquiries and supports name/email search and status filtering.
- `/admin/enquiries/[id]` displays client and questionnaire details, allows status changes and internal notes, and can delete an enquiry.
- `/admin/consultations` lists consultation records and provides a form to create a consultation.

Admin API routes are under `/api/admin/`. The report endpoint stores report metadata only; there is no report upload screen or binary storage implementation in this MVP.

## 4. Public enquiry flow

### Short contact form

`ContactForm` in `src/components/contact-form.tsx` collects a name, email, optional phone, category, short problem description, and privacy consent. It sends JSON to `POST /api/enquiries`.

The API applies an IP-keyed in-memory limit, validates the payload with `enquirySchema`, and finds or creates the `Client` using the unique email address. It then creates an `Enquiry` with source `contact` and a related `QuestionnaireResponse`. The answers are stored in the response's JSON field; category and consent timestamp are also stored as dedicated fields. A success response includes the enquiry ID.

### Structured discovery questionnaire

`DiscoveryForm` in `src/components/discovery-form.tsx` divides intake into four steps: contact details; problem category and description; duration, attempts, obstacles, and desired outcome; support format, urgency, extra context, and consent. It performs basic step validation in the browser and posts to `POST /api/questionnaire`.

The API validates again on the server with `questionnaireSchema`, checks whether this email has another enquiry in the prior ten minutes, and returns HTTP 409 if one is found. Otherwise it upserts the client, creates a `NEW` enquiry with source `discovery`, and stores all accepted answers in a related JSON response. Server validation is authoritative; browser checks are for a quicker user experience.

### Email notifications

After saving either kind of enquiry, the API calls `sendEnquiryEmails`. If `RESEND_API_KEY` is missing, email is skipped. When configured, the function attempts to send a notification to `COACH_TO_EMAIL` (falling back to `ADMIN_EMAIL`) and a receipt to the client. Email exceptions are caught by the submission handlers, so an email-provider issue does not undo an enquiry saved to PostgreSQL.

### Validation and request limiting

The schemas in `src/lib/validation.ts` enforce field lengths, valid email structure, allowed categories and option values, minimum problem-description length, and affirmative privacy consent. The simple rate limiter in `src/lib/rate-limit.ts` keeps counters in a process-local JavaScript `Map`; public forms allow five requests per IP per 15-minute window by default, and login allows eight. This counter is reset when the process restarts and is not shared across server instances, so it is a lightweight MVP guard rather than centralized production rate limiting.

## 5. Data model and relationships

The source of truth for the database shape is `prisma/schema.prisma`. Prisma generates a typed client used by the API routes and server components.

| Model | What it stores | Relationships / notes |
| --- | --- | --- |
| `AdminUser` | Admin email, bcrypt password hash, display name and role | Owns internal notes. Email is unique. |
| `Client` | Client name, unique email and optional phone | Can have many enquiries and consultations. |
| `Enquiry` | Intake record, status, source and timestamps | Belongs to a client; may have one questionnaire and one consultation; has notes. |
| `QuestionnaireResponse` | Category, consent timestamp and submitted answer JSON | One-to-one with enquiry; deleted with its enquiry. |
| `Service` | Service name, slug, description and active flag | Can be referenced by consultations. Seed script inserts the starter service. |
| `Consultation` | Client, optional enquiry/service, status, scheduled time, meeting link and follow-up fields | May have reports and follow-ups. An enquiry can be linked to at most one consultation. |
| `SessionReport` | Report title and optional filename, storage key, MIME type and byte size | Metadata linked to a consultation; the file bytes are not stored by this app. |
| `FollowUp` | Optional planned date, notes and completion flag | Linked to a consultation. The current UI/API does not expose follow-up management. |
| `InternalNote` | Private note content and creation/update timestamps | Linked to an enquiry and the admin author. |

Enquiry states are `NEW`, `UNDER_REVIEW`, `APPROVED`, `REJECTED`, `CONSULTATION_BOOKED`, and `COMPLETED`. Consultation states are `SCHEDULED`, `COMPLETED`, `CANCELLED`, `RESCHEDULED`, and `NO_SHOW`.

IDs are UUIDs. Timestamps are created and updated in the database via Prisma defaults. Indexes support common enquiry status/date/client lookups and consultation status/date/client lookups. Deleting an enquiry cascades to its questionnaire and notes; a linked consultation has its optional enquiry reference set to null. Deleting a client cascades to its enquiries and consultations. Service deletion nulls the optional service reference.

### How enquiry data is stored

Client identity fields (`fullName`, `email`, and optional `phone`) live on the `Client` record. Each submission creates an `Enquiry` record with its lifecycle status and source. The detailed answers, including the problem description, live in `QuestionnaireResponse.responses` as PostgreSQL JSON, while `category` and `consentAt` are separately queryable fields. Consent is recorded as the time the server accepted the submission. This means the same client email can have multiple enquiries over time, each with its own questionnaire and status.

## 6. Admin authentication and access

The seed script reads `ADMIN_EMAIL` and `ADMIN_PASSWORD`. If both are present, it hashes the password with bcrypt at cost 12 and upserts an `AdminUser` with the `OWNER` role. The raw password is not stored in the database.

`POST /api/admin/login` checks the submitted email/password against the stored user and hash. On success, `src/lib/auth.ts` issues an HS256-signed JWT containing user ID, email, and role. It is stored in an HTTP-only, same-site-lax cookie named `pps_admin_session`, with an eight-hour expiry and the secure flag in production. Logout deletes this cookie.

Admin API handlers call `getSession()` and return 401 when no valid session is present. The dashboard also checks the session before rendering. The session helper validates the signature and expiry using `AUTH_SECRET`. The current implementation checks for a valid signed-in session; the `ADMIN` versus `OWNER` role is stored in the token but is not used to enforce different permissions. Admin login is rate limited using the same process-local limiter described earlier.

## 7. Admin workflows and APIs

### Enquiries

`GET /api/admin/enquiries` returns enquiries with their client and questionnaire, ordered newest first. Optional `search` filters client name or email, and optional `status` filters lifecycle state. `GET /api/admin/enquiries/[id]` returns a single enquiry with its client, questionnaire, notes and consultation.

`PATCH /api/admin/enquiries/[id]` accepts a supported status and/or note. A non-empty note is saved with the current session user as its author. `DELETE` removes an enquiry (and, through database cascade rules, its questionnaire and notes). The detail page asks for confirmation before delete. The dashboard's counts are computed directly from enquiry records in PostgreSQL.

### Consultations

`GET /api/admin/consultations` returns consultations including client, enquiry and reports. `POST` validates the required client ID and scheduled date, then creates a scheduled consultation with optional enquiry, meeting link, and follow-up fields. When linked to an enquiry, the API changes that enquiry's status to `CONSULTATION_BOOKED`. The current creation form exposes a client, date/time, and meeting-link field; it does not currently offer enquiry selection or follow-up fields despite the API/model supporting some of them.

`PATCH /api/admin/consultations/[id]` can update status, date/time, meeting link, follow-up-required flag, and follow-up notes. The current consultations page lists and creates records but does not yet expose this update route through a user interface.

### Reports

`POST /api/admin/reports` creates a `SessionReport` metadata record for a consultation. Optional fields include file name, storage key, MIME type, and size. No upload, download, authorization-aware file serving, or object-store integration is included. Do not treat a populated storage key as proof that a file exists or is protected.

## 8. Database connection and setup

The Prisma datasource is PostgreSQL. `DATABASE_URL` is the normal pooled connection string used by Prisma at runtime. `DIRECT_URL` is the direct database connection used for migrations and other operations that require a non-pooled connection. `src/lib/prisma.ts` reuses one Prisma client in development through a `globalThis` cache to avoid creating extra clients during hot reload; production gets a module-level client instance.

Typical local setup:

1. Install Node.js 20 or newer and npm.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set the PostgreSQL URLs, `AUTH_SECRET`, and admin seed credentials. Email and analytics settings are optional.
4. Run `npm run db:generate` to generate the Prisma client.
5. Run `npm run db:migrate` to create/apply a local development migration, or use `npm run db:push` only for rapid local development or a new empty database.
6. Run `npm run db:seed` to seed the owner account (if both admin variables are present) and starter service.
7. Run `npm run dev` and open `http://localhost:3000`.

For deployment, configure environment variables on the host and run `npx prisma migrate deploy` against the intended database before serving traffic. Never commit `.env.local` or real secrets. See `README.md` and `.env.example` for the complete current variable list.

## 9. Environment settings

| Setting | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL runtime connection, typically Neon pooled URL |
| `DIRECT_URL` | Direct PostgreSQL connection for migrations |
| `AUTH_SECRET` | Strong random signing secret for admin session cookies |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Initial/upserted owner credentials for the seed script |
| `RESEND_API_KEY` | Enables Resend email delivery; empty/missing disables it |
| `RESEND_FROM_EMAIL` | Email sender identity |
| `COACH_TO_EMAIL` | Coach notification address; falls back to `ADMIN_EMAIL` |
| `NEXT_PUBLIC_SITE_URL` | Public canonical base URL used by site configuration |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional digits-only or formatted number; displayed as a WhatsApp link on contact page |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 measurement ID; when set, the root layout loads the GA script |

## 10. Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local Next.js development server |
| `npm run build` | Create production build |
| `npm run start` | Run the production server after building |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Prisma client from schema |
| `npm run db:push` | Push schema directly to DB (local/empty DB use only) |
| `npm run db:migrate` | Create/apply development migration |
| `npm run db:seed` | Upsert configured owner and starter service |

## 11. Current MVP boundaries and maintenance notes

- Email delivery is best effort and optional. A saved enquiry remains successful even if sending mail fails.
- Rate limiting is in memory, and therefore per-process rather than shared or persistent.
- Enquiry detail contains personal and potentially sensitive free-text information; access depends on admin session checks on the server APIs/pages.
- There is no actual report file storage, online scheduling/calendar connection, payment processing, or client-facing account area.
- Admin role distinctions are modeled but not yet used for permissions.
- The enquiry API accepts status values by a TypeScript cast when filtering; invalid status input may produce a database error response rather than a tailored validation response.
- Creating a consultation and changing its enquiry status are two separate database calls, not a single transaction.
- Error responses intentionally expose general messages; server logs contain only a brief operation-level message for public form failures.

When extending this MVP, update the Prisma schema and create a migration for relational changes, validate untrusted API input on the server, keep every sensitive admin operation behind session validation, and update this manual when implemented behavior changes.

## 12. Conclusion: the project in plain language

Think of the website as the front desk and the PostgreSQL database as its filing cabinet. A visitor fills out either the short contact form or the longer discovery questionnaire. The server checks that the answers make sense, looks up the person by email, and stores their name, email, and optional phone in the **Client** record. It then creates a separate **Enquiry** record to track that request and saves the detailed answers and consent time in a linked **QuestionnaireResponse** record. The database connection is provided by `DATABASE_URL` (with `DIRECT_URL` for schema changes and migrations), and Prisma is the layer that lets the application read and write those records.

An admin signs in with a password whose hash is stored in the database. The app gives the browser a signed, time-limited, HTTP-only session cookie. While signed in, the admin can review the enquiry, change its status, add private notes, and create consultation records. A consultation stores who it is for, when it is scheduled, its status, and optionally a meeting link and follow-up information. Report records can describe a file, but the file itself is not uploaded or saved by this application yet. Email receipts and coach notifications can be sent through Resend when configured; they are extra notifications, while the database remains the main place where enquiry and booking information is kept.
