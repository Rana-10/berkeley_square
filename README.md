# Berkeley Square Capital: main website

Next.js 15 site for Berkeley Square Capital: home, Advisory, Asset Management and Trade Finance pages, about, contact, appointment booking, legal pages and an appointments admin. Property sales, lettings and property finance live on the separate property site (Berkeley Square Real Estate), which the menu links to.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

On Windows PowerShell, use `npm.cmd run dev` if script execution is blocked.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string. Tables are created on first use. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | For setup | Used only by `npm run seed:admin` to create the admin account (see below). Not needed on the host. |
| `ADMIN_JWT_SECRET` | Yes | Long random string that signs the admin session cookie. |
| `NEXT_PUBLIC_PROPERTY_SITE_URL` | Yes in production | Public address of the property site, e.g. `https://property.example.com`. Defaults to `http://localhost:3001`. Read at build time, so redeploy after changing it. |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `ADMIN_NOTIFICATION_EMAIL` | No | Email notifications for new appointment requests. Without them, requests are still saved. |

## Deploy

The site is a standard Next.js app and deploys to Vercel with no extra configuration:

1. Import the repository in Vercel (framework preset: Next.js).
2. Add the environment variables above for Production.
3. Create the admin account once: put the production `DATABASE_URL`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your local `.env.local` and run `npm run seed:admin`. Sign in at `/admin/login`.
4. Deploy, then add your domain.

On any other Node host (Node 18.18 or later): `npm ci && npm run build && npm start`. The server listens on `PORT` (default 3000).

## Checks

```bash
npm run lint
npm test
npm run build
```

To build while `npm run dev` is running, set `NEXT_DIST_DIR=.next-build` so the build doesn't overwrite the dev server's `.next` folder.
