# Moodrop — Website Implementation Plan

## 1. Overview

Build a lightweight, responsive marketing website for **Moodrop**, an Android application that turns saved Pinterest Pins into automatically rotating phone wallpapers.

The website's primary objectives are:

1. Establish Moodrop's brand identity.
2. Explain the application's functionality.
3. Build trust with potential users.
4. Provide publicly accessible legal and support pages.
5. Fulfil the website and privacy policy requirements for Pinterest Developer API registration.

This is a static marketing website, not a web application.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| TypeScript | Type safety |
| App Router | Routing |
| Tailwind CSS | Styling |
| Vercel | Hosting and deployment |
| Google Fonts | Typography |
| Lucide React | Icons |

### Technical Requirements

- Use the latest stable Next.js version.
- Use TypeScript throughout.
- Use Next.js App Router.
- Prefer Server Components.
- Avoid unnecessary client-side JavaScript.
- Optimize images and fonts.
- Ensure responsive layouts across mobile, tablet and desktop.
- Keep the website lightweight and SEO-friendly.

## 3. Website Structure

The website will initially contain four pages.

### 3.1 Homepage

**Route:** `/`

Purpose: Introduce Moodrop and communicate its value proposition.

Sections:

1. **Navigation**
   - Moodrop logo.
   - Home.
   - About / How it works.
   - Privacy.
   - Contact.

2. **Hero Section**
   - Main headline: "Your saved inspiration. Your wallpaper."
   - Supporting description: "Turn your favorite Pinterest Pins into automatically rotating phone wallpapers."
   - CTA: "Coming soon to Android."
   - Attractive smartphone mockup showcasing rotating wallpapers.

3. **How It Works**
   - Step 1: Connect your Pinterest account.
   - Step 2: Select your favorite Pinterest boards.
   - Step 3: Let Moodrop automatically refresh your wallpaper.

4. **Features**
   - Pinterest board integration.
   - Automatic wallpaper rotation.
   - Customizable wallpaper intervals.
   - On-device wallpaper management.
   - Privacy-focused architecture.

5. **App Preview**
   - Application screenshots.
   - Wallpaper previews.
   - Examples of different aesthetic styles.

6. **Privacy Section**
   - Explain that Moodrop accesses Pinterest content with user authorization.
   - Highlight local-first data handling.

7. **Final CTA**
   - Android app coming soon.

8. **Footer**
   - Privacy Policy.
   - Terms of Service.
   - Contact.
   - Pinterest disclaimer.

### 3.2 Privacy Policy

**Route:** `/privacy-policy`

Purpose: Explain how Moodrop collects, accesses, processes, stores and protects user information.

Required sections:

- Introduction.
- Information accessed.
- Pinterest account authorization.
- Pinterest API usage.
- OAuth authentication.
- Access token and refresh token storage.
- Image downloading and caching.
- Local device storage.
- Data retention and deletion.
- Third-party services.
- Data security.
- User rights.
- Account disconnection.
- Policy updates.
- Contact information.

Important implementation considerations:

- Accurately describe the actual data handling implementation.
- Explain what Pinterest information Moodrop accesses.
- Explain how users can disconnect Pinterest.
- Explain how users can delete locally stored information.
- Do not claim that data is never transmitted to external servers if the implementation uses server-side OAuth token exchange.
- Include Pinterest's required attribution and policy disclosures.

### 3.3 Terms of Service

**Route:** `/terms`

Purpose: Define the terms and conditions governing Moodrop usage.

Sections:

- Acceptance of terms.
- Description of the service.
- User responsibilities.
- Pinterest integration disclaimer.
- Intellectual property.
- Third-party services.
- Service availability.
- Limitation of liability.
- Changes to the service.
- Changes to terms.
- Contact information.

### 3.4 Contact / Support

**Route:** `/contact`

Purpose: Provide a public contact point for users and Pinterest reviewers.

Include:

- Support email address.
- General inquiries.
- Bug reports.
- Pinterest connection issues.
- Wallpaper scheduling issues.
- Data deletion requests.

Use a mailto link initially. No contact form backend is required.

## 4. Design Direction

Moodrop should have a warm, minimal, editorial visual identity.

The design should communicate creativity, inspiration and personalization.

### Color Palette

| Token | Color |
|---|---|
| Background | `#F6F1EA` |
| Dark Background | `#171411` |
| Primary Text | `#1F1B16` |
| Secondary Text | `#6B625A` |
| Accent | `#C65D3B` |
| Border | `#DED5CA` |

### Typography

- Headings: Fraunces or Instrument Serif.
- Body: DM Sans or Inter.

### Design Principles

- Minimal and editorial.
- Generous whitespace.
- Large typography.
- Rounded visual elements.
- High-quality lifestyle and aesthetic imagery.
- Subtle transitions and animations.
- Mobile-first responsive design.

Avoid making the website look like a generic SaaS landing page.

Do not imitate Pinterest's branding or use its logo as Moodrop's identity.

## 5. Homepage Content

### Brand Name

Moodrop

### Tagline

Your saved inspiration. Your wallpaper.

### Hero Description

Turn your favorite Pinterest Pins into automatically rotating phone wallpapers.

### How It Works

**Connect**

Connect your Pinterest account securely.

**Choose**

Select the Pinterest boards that inspire you.

**Enjoy**

Let Moodrop automatically refresh your phone wallpaper with images you love.

### Privacy Statement

Your inspiration stays yours. Moodrop is designed with privacy in mind, keeping user preferences and wallpaper management on your device wherever possible.

Ensure this statement accurately reflects the shipped implementation.

### Pinterest Disclaimer

Moodrop is an independent application and is not affiliated with, endorsed by, or sponsored by Pinterest.

## 6. Project Structure

Create a separate repository named `moodrop-website`.

```text
moodrop-website/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   │
│   ├── privacy-policy/
│   │   └── page.tsx
│   │
│   ├── terms/
│   │   └── page.tsx
│   │
│   └── contact/
│       └── page.tsx
│
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── Features.tsx
│   ├── AppPreview.tsx
│   └── CTA.tsx
│
├── public/
│   ├── images/
│   ├── logo.svg
│   └── favicon.ico
│
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## 7. SEO and Metadata

Configure appropriate metadata for every page.

### Homepage

Title: Moodrop — Your Saved Inspiration, Your Wallpaper

Description: Turn your favorite Pinterest Pins into automatically rotating phone wallpapers with Moodrop.

### Privacy Policy

Title: Privacy Policy | Moodrop

### Terms

Title: Terms of Service | Moodrop

### Contact

Title: Contact & Support | Moodrop

Additional requirements:

- Open Graph metadata.
- Twitter/X card metadata.
- Favicon.
- Sitemap.
- Robots.txt.
- Semantic HTML.
- Descriptive image alt text.

## 8. Privacy and Security Considerations

Moodrop's Android application uses Pinterest OAuth and accesses Pinterest boards and Pins with user authorization.

The website must accurately document the following:

| Information | Planned handling |
|---|---|
| Pinterest access token | Encrypted on-device storage |
| Pinterest refresh token | Encrypted on-device storage |
| Board IDs | Local storage |
| Recent Pin IDs | Local storage |
| Downloaded images | Temporary local cache |
| Wallpaper preferences | Local storage |
| Moodrop user account | Not required for v1 |
| Analytics | None planned for v1 |
| Backend | None planned for v1 |

### OAuth Security

The Pinterest Client Secret must never be embedded inside the Android APK.

Use a stateless serverless function for OAuth authorization-code exchange and token refresh if required.

The serverless function should not persist user tokens or Pinterest content unless explicitly required by a future architecture change.

The website itself does not need Pinterest API integration.

## 9. Deployment

Use Vercel for hosting.

### Deployment Steps

1. Create the Next.js project.
2. Implement all four pages.
3. Verify responsive layouts.
4. Configure SEO metadata.
5. Push the repository to GitHub.
6. Import the repository into Vercel.
7. Deploy the website.
8. Connect a custom domain.
9. Verify that all pages are publicly accessible.
10. Add the website and privacy policy URLs to the Pinterest Developer application.

### Suggested Domains

- moodrop.app
- moodrop.in
- getmoodrop.com

Domain availability must be checked before purchase.

A Vercel subdomain can be used during initial development.

## 10. Implementation Milestones

### Phase 1 — Project Setup

- [ ] Create Next.js + TypeScript project.
- [ ] Configure Tailwind CSS.
- [ ] Configure typography.
- [ ] Establish design tokens.
- [ ] Create reusable layout components.
- [ ] Configure responsive navigation.

### Phase 2 — Homepage

- [ ] Implement navigation.
- [ ] Implement hero section.
- [ ] Implement How It Works.
- [ ] Implement Features.
- [ ] Implement App Preview.
- [ ] Implement Privacy section.
- [ ] Implement CTA.
- [ ] Implement footer.

### Phase 3 — Legal Pages

- [ ] Draft Privacy Policy.
- [ ] Implement Privacy Policy page.
- [ ] Draft Terms of Service.
- [ ] Implement Terms page.
- [ ] Implement Contact page.
- [ ] Add Pinterest disclaimer.
- [ ] Verify all legal disclosures against the actual application implementation.

### Phase 4 — SEO and Optimization

- [ ] Configure page metadata.
- [ ] Configure Open Graph images.
- [ ] Add favicon.
- [ ] Add sitemap.
- [ ] Add robots.txt.
- [ ] Optimize images.
- [ ] Test accessibility.
- [ ] Test mobile responsiveness.

### Phase 5 — Deployment

- [ ] Push code to GitHub.
- [ ] Deploy to Vercel.
- [ ] Configure custom domain.
- [ ] Verify HTTPS.
- [ ] Verify privacy policy accessibility.
- [ ] Verify all website links.
- [ ] Submit website details to Pinterest Developer Portal.

## 11. Scope Exclusions

The following features are intentionally excluded from the initial website:

- User authentication.
- User dashboard.
- Database.
- CMS or blog.
- Newsletter subscription system.
- Payment integration.
- Subscription management.
- Pinterest API integration on the website.
- Admin panel.
- Analytics and tracking scripts.

These features are unnecessary for the initial marketing and developer-registration objectives.

## 12. Final Deliverables

At completion, the project should provide:

1. A responsive Moodrop landing page.
2. A publicly accessible Privacy Policy.
3. A Terms of Service page.
4. A Contact and Support page.
5. SEO-ready metadata.
6. A production deployment on Vercel.
7. A stable public website URL.
8. A stable public privacy policy URL.

## 13. Recommended Execution Order

1. Build the homepage.
2. Create the Privacy Policy and Terms pages.
3. Create the Contact page.
4. Deploy the website to Vercel.
5. Connect a custom domain if available.
6. Verify the website and legal pages.
7. Submit the website details with the Pinterest Developer application.
8. Continue Android application development independently.

**Important:** Keep the website independent of the Android application repository. The website should remain a lightweight, static marketing and legal-information platform, with its own deployment lifecycle.