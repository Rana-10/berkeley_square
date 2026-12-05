# Berkeley Square Capital: property website

Next.js 15 site for Berkeley Square Capital's property, financial services (loans) and asset management work, with its admin for properties, loan rules and applications. The main corporate website links here from Asset Management > Property and from its footer.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3001
```

On Windows PowerShell, use `npm.cmd run dev` if script execution is blocked.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string. |
| `TYPEORM_SYNCHRONIZE` | No | Set to `true` once, on a new empty database, to create the property tables. Keep it `false` everywhere else, because it can drop columns. |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Yes | Property image uploads from the admin. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | For setup | Used only by `npm run seed:admin` to create the admin account (see below). Not needed on the host. |
| `ADMIN_JWT_SECRET` | Yes | Long random string that signs the admin session cookie. |
| `NEXT_PUBLIC_MAIN_SITE_URL` | Yes in production | Public address of the main site, e.g. `https://bsqcap.com`. The menu's Financial Services, Asset Management and Trade Finance items link there. Defaults to `http://localhost:3000`. Read at build time, so redeploy after changing it. |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `ADMIN_NOTIFICATION_EMAIL` | No | Email notifications for new applications and appointments. Without them, submissions are still saved. |

## Deploy

The site is a standard Next.js app and deploys to Vercel with no extra configuration:

1. Import the repository in Vercel (framework preset: Next.js).
2. Add the environment variables above for Production.
3. Create the admin account once: put the production `DATABASE_URL`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your local `.env.local` and run `npm run seed:admin`. Sign in at `/admin/login`.
4. Deploy, then add the domain (for example a `property.` subdomain).
5. Set the main site's `NEXT_PUBLIC_PROPERTY_SITE_URL` to this address and redeploy the main site.

On any other Node host (Node 18.18 or later): `npm ci && npm run build && npm start`. The server listens on `PORT` (default 3000; development uses 3001).

## Checks

```bash
npm run lint
npm test
npm run build
```

To build while `npm run dev` is running, set `NEXT_DIST_DIR=.next-build` so the build doesn't overwrite the dev server's `.next` folder.
