# Gym Management

A Next.js gym management application for public visitors, gym members, and staff. It provides an accessible public site plus secure member profiles, memberships, classes, and bookings once Clerk and Supabase are configured.

## Stack

- Next.js 16 App Router and React 19
- Tailwind CSS 4
- Clerk authentication
- Supabase PostgreSQL through Prisma
- Zod server-side validation
- Lucide icons

## Project structure

- src/app: routes, route handlers, and UI components
- src/app/components/ui: small shared display primitives
- src/app/components/members and classes: interactive staff and schedule views
- src/lib: server-only authentication, authorization, validation, database, and data access
- prisma/schema.prisma: relational Prisma schema
- prisma/migrations: versioned PostgreSQL migration
- src/proxy.js: Clerk integration for Next.js 16

## Local setup

1. Install dependencies with npm install.
2. Copy .env.example to .env.local.
3. Fill in the Clerk and Supabase values described below.
4. Generate the Prisma client with npm run db:generate.
5. Apply the schema with npm run db:migrate.
6. Start the application with npm run dev.
7. Open http://localhost:3000.

Production build:

    npm run build
    npm run start

## Environment variables

| Variable | Purpose |
| --- | --- |
| NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY | Clerk public browser key |
| CLERK_SECRET_KEY | Clerk server secret. Never expose this to the browser. |
| DATABASE_URL | Supabase pooled PostgreSQL connection string for the app |
| DIRECT_URL | Direct Supabase PostgreSQL connection string for Prisma migrations |

Only .env.example is committed. Keep .env.local private.

## Clerk setup

1. Create a Clerk application and enable the preferred sign-in methods.
2. Copy its publishable and secret keys to .env.local.
3. In Clerk's session-token customization, include public metadata if you choose to display role claims:

    { "metadata": "{{user.public_metadata}}" }

4. Start the app, create the first user, then add a matching Profile record in the database.
5. Set that Profile role to ADMIN to create the first staff operator.

The server treats the database Profile role as the authorization source of truth. A browser-supplied role is never accepted. Clerk public metadata can mirror roles for UI use, but role changes must be made through a trusted server or Clerk Dashboard workflow.

## Supabase and database setup

1. Create a Supabase project.
2. Open Project Settings, Database, and collect the pooled and direct PostgreSQL connection strings.
3. Put the pooled value in DATABASE_URL and direct value in DIRECT_URL.
4. Run npm run db:generate.
5. Run npm run db:migrate -- --name initial_schema for a new database, or use the checked-in migration with your normal migration deployment process.
6. Confirm the Profile, Membership, GymClass, and Booking tables exist.

The schema includes:

- Profile linked to a Clerk user ID
- Membership history and current-status support
- GymClass schedule, capacity, and cancellation support
- Booking uniqueness for one member per class
- A PostgreSQL trigger that rejects a booking once class capacity is reached

## Roles

ADMIN and STAFF can manage members, memberships, classes, cancellations, and class bookings.

MEMBER users can see their own dashboard and profile, view classes, book when an active membership exists, and cancel their own booking.

Every route handler checks its own authorization. Proxy support is deliberately not the only security control.

## API overview

| Route | Operations |
| --- | --- |
| /api/members | GET, POST for staff |
| /api/members/:id | GET for staff or owner; PATCH and DELETE/deactivate for staff |
| /api/memberships | GET for staff or owner; POST and PATCH for staff |
| /api/classes | GET schedule; POST, PATCH, DELETE/cancel for staff |
| /api/bookings | GET own bookings or staff class bookings; POST and DELETE with ownership checks |

Responses use a stable { data } success wrapper or { error: { message } } error wrapper. Validation occurs on the server with appropriate 4xx/5xx HTTP responses.

## Main workflows

- Staff add a member after the user has registered through Clerk and provide the Clerk user ID.
- Staff create a membership. Creating an ACTIVE membership expires prior active memberships for that member.
- Staff create a class with capacity and times.
- Members with an active membership book a class. The API checks membership, class cancellation, capacity, and duplicate bookings.
- Staff can deactivate a profile rather than deleting private history.

## Current scope

The foundations for payments, attendance, trainers, equipment, reports, and notifications are intentionally not implemented yet. The app remains usable without service credentials for its public pages and setup guidance; authenticated workflows only activate after Clerk and Supabase are configured.
