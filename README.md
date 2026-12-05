# Moodrop Website

Official static marketing and legal-information website for **Moodrop**, an independent Android application that turns saved Pinterest Pins into automatically rotating phone wallpapers.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Typography:** Fraunces & DM Sans via `next/font/google`
- **Icons:** Lucide React
- **Hosting:** Vercel

## Routes

- `/` — Moodrop marketing homepage (Hero, How It Works, Features, App Preview, Privacy Highlight, CTA)
- `/privacy-policy` — Privacy Policy detailing Pinterest OAuth, stateless token exchange, encrypted on-device token storage, and local-first device handling
- `/terms` — Terms of Service
- `/contact` — Contact & Support page with `mailto:` links for general inquiries, bug reports, Pinterest connection issues, wallpaper scheduling issues, and data deletion requests
- `/sitemap.xml` & `/robots.txt` — Generated via Next.js App Router metadata routes

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run lint
npm run build
```

## Deployment on Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Optionally set `NEXT_PUBLIC_SITE_URL` (e.g. `https://moodrop.app`) for canonical URLs and sitemap generation.
4. Deploy and verify `/`, `/privacy-policy`, `/terms`, and `/contact` over HTTPS before submitting the URLs to the Pinterest Developer Portal.

---

*Moodrop is an independent application and is not affiliated with, endorsed by, or sponsored by Pinterest.*
# moondrop-web
# moondrop-web
