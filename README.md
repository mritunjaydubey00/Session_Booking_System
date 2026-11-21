# Professional Problem-Solving

Production-oriented Next.js MVP for an independent problem-solving coaching service.

## Requirements

- Node.js 20 or newer
- npm
- A Neon PostgreSQL database

## Local setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and configure it.
3. Generate Prisma: `npm run db:generate`
4. Create database tables: `npm run db:migrate`
5. Seed the demo admin and service: `npm run db:seed`
6. Start the site: `npm run dev`

Open `http://localhost:3000`.

## Environment variables

- `DATABASE_URL`: pooled Neon PostgreSQL connection string.
- `DIRECT_URL`: direct Neon PostgreSQL connection string.
- `AUTH_SECRET`: strong random secret for signed admin sessions.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`: credentials used by the seed script.
- `RESEND_API_KEY`: Resend API credential.
- `RESEND_FROM_EMAIL`: verified sender identity.
- `COACH_TO_EMAIL`: destination for coach notifications.
- `NEXT_PUBLIC_SITE_URL`: canonical public URL.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: digits including country code.
- `NEXT_PUBLIC_GA_ID`: Google Analytics 4 measurement ID.

Email delivery is optional until credentials are configured.

## Database migrations

Initial local migration:

```bash
npx prisma migrate dev --name init
```

Deploy migrations:

```bash
npx prisma migrate deploy
```

`npm run db:push` is intended only for rapid local development or an empty database.

## Admin

Visit `/admin/login`. Seed credentials come from `ADMIN_EMAIL` and `ADMIN_PASSWORD`. Passwords are hashed with bcrypt and sessions use signed HTTP-only cookies.

## Report storage

The database stores private report metadata. Actual file upload requires a private object store such as S3-compatible storage or Vercel Blob before files can be uploaded.

## Deployment

Deploy to Vercel or another Node-compatible host. Add all environment variables, run migrations, use HTTPS, and confirm the database and email provider. Enable analytics only after applicable consent requirements are implemented.
