# No Antenna website

This repository contains the No Antenna website, built with Next.js. There is no source `index.html`: Next.js renders the `/` route from `app/page.tsx`. Vercel builds and serves it automatically.

## Deploy on Vercel from GitHub

1. In Vercel, choose **Add New → Project**, import `mehedikhann/No-Antenna`, and leave **Root Directory** as the repository root.
2. Choose the **Next.js** framework preset. The repository specifies Node.js 22, pnpm 10, and `next build`. Leave the Build Command and Output Directory at their detected defaults.
3. No environment variables are required for the pages or the contact form (see **Contact form** below).
4. Deploy. Vercel will build the project and produce a URL. Subsequent pushes to `main` will trigger new production deployments.
5. In **Settings → Domains**, add `www.noantenna.com`. Keep DNS management at Hostinger and add the DNS records Vercel displays there. Add `noantenna.com` as well if you want the bare domain to redirect.

## Contact form

The strategic discussion form posts to the same-origin `/api/inquiries` route. The server validates the request and forwards it to FormSubmit for delivery to `antennano@gmail.com`. No Vercel environment variables are required for this form. FormSubmit requires activation by the recipient email address before it will forward submissions; confirm the activation message in that mailbox if delivery reports a setup problem.

## Local development

Requires Node.js 22 and pnpm 10.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. Check the production build with `pnpm build`.

## Source layout

- `app/page.tsx`, `app/site-client.tsx`, and `app/globals.css`: page, interactions, animation, and styles.
- `app/api/inquiries/route.ts`: validates and forwards form submissions to FormSubmit.
- `public/`: logos, social image, and favicon.
- `app/privacy/page.tsx`, `app/terms/page.tsx`: legal pages.

Some `worker/`, `db/`, `drizzle/`, and `scripts/` files are retained from the original ChatGPT Sites source. The Vercel Next.js build does not run them. The existing hosted Site remains a separate deployment. Both form endpoints forward inquiries for email delivery.
