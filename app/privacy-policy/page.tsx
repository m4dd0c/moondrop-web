import type { Metadata } from "next";
import Link from "next/link";
import { PINTEREST_DISCLAIMER, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Moodrop accesses Pinterest boards and Pins with your authorization, handles OAuth tokens securely, and manages wallpaper data on your Android device.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      "How Moodrop collects, accesses, processes, stores, and protects user information.",
    url: "/privacy-policy",
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      "How Moodrop collects, accesses, processes, stores, and protects user information.",
  },
};

const DATA_SUMMARY = [
  {
    item: "Pinterest access token",
    handling: "Encrypted on-device storage",
    notes: "Used solely to authorize read requests to Pinterest APIs on your behalf.",
  },
  {
    item: "Pinterest refresh token",
    handling: "Encrypted on-device storage",
    notes: "Used to renew an expired access token via the stateless OAuth helper.",
  },
  {
    item: "Board IDs",
    handling: "Local device storage",
    notes: "Identifies the Pinterest boards you chose for wallpaper rotation.",
  },
  {
    item: "Recent Pin IDs",
    handling: "Local device storage",
    notes: "Helps avoid immediately repeating recently displayed wallpapers.",
  },
  {
    item: "Downloaded images",
    handling: "Temporary local cache",
    notes: "Stored temporarily on your device to apply and schedule wallpapers.",
  },
  {
    item: "Wallpaper preferences",
    handling: "Local device storage",
    notes: "Rotation interval, home/lock screen selection, and network preferences.",
  },
  {
    item: "Moodrop user account",
    handling: "Not required for v1",
    notes: "No Moodrop registration, email login, or profile is created.",
  },
  {
    item: "Analytics",
    handling: "None in v1",
    notes: "No third-party analytics SDKs, ad trackers, or telemetry.",
  },
  {
    item: "Remote user database",
    handling: "None in v1",
    notes: "No central server stores your boards, Pins, or wallpaper history.",
  },
] as const;

const SECTIONS = [
  { id: "introduction", label: "1. Introduction" },
  { id: "information-accessed", label: "2. Information Accessed" },
  { id: "pinterest-authorization", label: "3. Pinterest Account Authorization" },
  { id: "pinterest-api-usage", label: "4. Pinterest API Usage" },
  { id: "oauth-authentication", label: "5. OAuth Authentication" },
  { id: "token-storage", label: "6. Access Token and Refresh Token Storage" },
  { id: "image-caching", label: "7. Image Downloading and Caching" },
  { id: "local-storage", label: "8. Local Device Storage" },
  { id: "retention-deletion", label: "9. Data Retention and Deletion" },
  { id: "third-party-services", label: "10. Third-Party Services" },
  { id: "data-security", label: "11. Data Security" },
  { id: "user-rights", label: "12. User Rights" },
  { id: "account-disconnection", label: "13. Account Disconnection" },
  { id: "policy-updates", label: "14. Policy Updates" },
  { id: "contact-information", label: "15. Contact Information" },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
      <header className="max-w-3xl border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
          Legal &amp; Privacy
        </p>
        <h1 className="display-section mt-3 text-foreground">Privacy Policy</h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          Effective date: December 5, 2026 &middot; Last updated: December 5, 2026
        </p>
        <p className="mt-4 text-base leading-relaxed text-foreground/90">
          Your inspiration stays yours. Moodrop is designed with privacy in
          mind, keeping user preferences and wallpaper management on your
          Android device wherever possible while remaining completely transparent
          about how Pinterest OAuth and image fetching work.
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[16rem_1fr] lg:items-start">
        {/* Table of contents */}
        <aside className="rounded-2xl border border-border bg-surface p-5 lg:sticky lg:top-24">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Contents
          </h2>
          <nav aria-label="Privacy policy sections" className="mt-4">
            <ul className="space-y-2 text-sm">
              {SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="block rounded-lg px-2 py-1 text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Policy Body */}
        <article className="prose-editorial max-w-[68ch] space-y-12 text-base leading-relaxed text-foreground/90">
          {/* At-a-glance data table */}
          <section aria-labelledby="data-summary-heading">
            <h2
              id="data-summary-heading"
              className="font-serif text-2xl font-medium text-foreground"
            >
              Architecture Summary
            </h2>
            <p className="mt-2 text-sm text-muted">
              Overview of how Moodrop v1 handles each category of information.
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-surface">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Summary of information accessed by Moodrop and how it is stored
                </caption>
                <thead>
                  <tr className="border-b border-border bg-surface-muted/70">
                    <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                      Information
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                      Handling in v1
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                      Purpose
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {DATA_SUMMARY.map((row) => (
                    <tr key={row.item}>
                      <th
                        scope="row"
                        className="px-4 py-3 align-top font-medium text-foreground"
                      >
                        {row.item}
                      </th>
                      <td className="px-4 py-3 align-top text-accent-text font-medium">
                        {row.handling}
                      </td>
                      <td className="px-4 py-3 align-top text-muted">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="introduction" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              1. Introduction
            </h2>
            <p>
              This Privacy Policy explains how <strong>{SITE_NAME}</strong>{" "}
              (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the app&rdquo;)
              collects, accesses, processes, stores, and protects information
              when you use the Moodrop Android application or visit our
              marketing website.
            </p>
            <p>
              Moodrop is an independent Android application that turns Pins from
              your authorized Pinterest boards into automatically rotating phone
              wallpapers. We built Moodrop with a local-first architecture: we do
              not require a separate Moodrop account in v1, we do not operate a
              user content database, and we do not sell or share personal data.
            </p>
          </section>

          <section id="information-accessed" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              2. Information Accessed
            </h2>
            <p>
              When you connect your Pinterest account, Moodrop accesses only the
              minimum Pinterest information needed to display your boards and
              apply Pin artwork as wallpapers:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-foreground/90">
              <li>
                <strong>Pinterest boards:</strong> Board identifiers, names, and
                board metadata so you can choose which boards to rotate.
              </li>
              <li>
                <strong>Pinterest Pins and media URLs:</strong> Pin identifiers
                and image asset URLs within the boards you select.
              </li>
              <li>
                <strong>OAuth tokens:</strong> Access and refresh tokens issued
                by Pinterest upon your authorization.
              </li>
              <li>
                <strong>Local preferences:</strong> Your chosen board IDs,
                recent Pin IDs, rotation interval, wallpaper target (home screen,
                lock screen, or both), and network preferences.
              </li>
            </ul>
            <p>
              Moodrop does not access your Pinterest password, direct messages,
              payment details, or unrelated personal files on your Android
              device. Our public marketing website is purely informational and
              does not include analytics scripts, tracking cookies, or user
              accounts.
            </p>
          </section>

          <section id="pinterest-authorization" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              3. Pinterest Account Authorization
            </h2>
            <p>
              Moodrop accesses your Pinterest boards and Pins strictly with your
              explicit authorization. During setup, you are directed to
              Pinterest&apos;s official authorization screen, where you review the
              requested read permissions and decide whether to grant access.
              Without your consent, Moodrop cannot read your boards or fetch any
              Pinterest imagery.
            </p>
          </section>

          <section id="pinterest-api-usage" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              4. Pinterest API Usage
            </h2>
            <p>
              Moodrop uses the official Pinterest API to list your boards and
              retrieve Pins from the boards you select for wallpaper rotation.
              Moodrop uses this access strictly in read-only fashion for your
              personal wallpaper display—it does not create, edit, delete, or
              republish Pins or boards on your behalf, and it does not aggregate
              Pinterest content into a public gallery or external service.
            </p>
            <p className="text-sm text-muted">
              {PINTEREST_DISCLAIMER} Moodrop&apos;s use of Pinterest data is
              governed by the permissions you grant and Pinterest&apos;s API and
              Developer Terms.
            </p>
          </section>

          <section id="oauth-authentication" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              5. OAuth Authentication
            </h2>
            <p>
              To protect Pinterest&apos;s OAuth credentials, the Pinterest
              Client Secret is never embedded inside the Moodrop Android APK.
              Instead, when you sign in with Pinterest or when the app refreshes
              an expired session, Moodrop transmits the temporary OAuth
              authorization code (or refresh token during refresh) to a
              stateless serverless OAuth exchange function operated for Moodrop.
            </p>
            <p>
              This stateless serverless function performs the token exchange or
              refresh request directly with Pinterest&apos;s OAuth endpoint over
              HTTPS and immediately returns the resulting tokens to your Android
              device. It does <strong>not</strong> log, archive, or persist your
              OAuth tokens, Pinterest boards, or Pin content in a database.
            </p>
          </section>

          <section id="token-storage" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              6. Access Token and Refresh Token Storage
            </h2>
            <p>
              Once returned to the Moodrop app, your Pinterest access token and
              refresh token are stored locally on your Android device using
              encrypted on-device storage backed by the Android Keystore system.
              Tokens are stored solely so Moodrop can refresh your wallpaper on
              schedule without prompting you to sign in each time.
            </p>
          </section>

          <section id="image-caching" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              7. Image Downloading and Caching
            </h2>
            <p>
              When Moodrop schedules or applies a wallpaper, the app downloads
              the selected Pin image directly to a temporary local cache inside
              Moodrop&apos;s private application storage on your device so
              Android&apos;s WallpaperManager can render it reliably. Cached
              images are automatically rotated out or overwritten as new
              wallpapers are fetched and are not uploaded to any Moodrop server.
            </p>
          </section>

          <section id="local-storage" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              8. Local Device Storage
            </h2>
            <p>
              The following operational state is stored locally on your Android
              device:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Selected Pinterest board IDs</li>
              <li>Recently displayed Pin IDs (to keep rotation fresh)</li>
              <li>
                Wallpaper preferences (refresh interval, target screen, Wi-Fi
                settings)
              </li>
              <li>Temporarily cached wallpaper image files</li>
              <li>Encrypted Pinterest access and refresh tokens</li>
            </ul>
            <p>
              Moodrop v1 does not create a Moodrop user account, does not ship
              behavioral analytics or crash-tracking SDKs that profile users,
              and does not replicate your local preferences to a remote backend.
            </p>
          </section>

          <section id="retention-deletion" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              9. Data Retention and Deletion
            </h2>
            <p>
              Because Moodrop stores your tokens, preferences, and temporary
              image cache on your device rather than in a remote Moodrop user
              database, you retain direct control over retention:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Temporary images:</strong> Cached wallpaper images are
                kept only as needed for active and upcoming rotations and are
                cleared when the app cache is emptied.
              </li>
              <li>
                <strong>Deleting local data:</strong> You can delete all
                locally stored tokens, board IDs, Pin IDs, preferences, and
                cached images at any time by disconnecting your account in
                Moodrop, clearing Moodrop&apos;s app storage in Android
                Settings, or uninstalling the application.
              </li>
              <li>
                <strong>Stateless OAuth helper:</strong> No user tokens or
                Pinterest content are retained after an OAuth exchange or
                refresh request completes.
              </li>
            </ul>
          </section>

          <section id="third-party-services" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              10. Third-Party Services
            </h2>
            <p>Moodrop interacts with the following external services:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Pinterest:</strong> Used for OAuth authentication,
                reading your authorized boards and Pins, and downloading Pin
                images. Your use of Pinterest remains subject to Pinterest&apos;s
                own Privacy Policy and Terms of Service.
              </li>
              <li>
                <strong>Stateless serverless OAuth hosting:</strong> Used
                strictly during OAuth code exchange and token refresh to protect
                application credentials over HTTPS without storing user tokens.
              </li>
              <li>
                <strong>Vercel:</strong> Hosts this static marketing website and
                legal documentation pages.
              </li>
            </ul>
          </section>

          <section id="data-security" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              11. Data Security
            </h2>
            <p>
              We apply practical technical safeguards to protect your
              authorization credentials and device data:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                All communication with Pinterest APIs and the OAuth exchange
                endpoint occurs over encrypted HTTPS (TLS).
              </li>
              <li>
                Access and refresh tokens are encrypted at rest on your Android
                device.
              </li>
              <li>
                The Pinterest Client Secret is kept server-side inside the
                stateless OAuth exchange function and never bundled into the
                Android application.
              </li>
            </ul>
          </section>

          <section id="user-rights" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              12. User Rights
            </h2>
            <p>
              Depending on your jurisdiction, you may have rights to access,
              correct, restrict, or delete personal information. Because Moodrop
              v1 does not maintain user accounts or a remote database of your
              boards or Pins, you can exercise deletion directly on your device
              (by disconnecting Pinterest, clearing app data, or uninstalling)
              and revoke Pinterest permissions directly through Pinterest. If
              you have any privacy request or question—for example, regarding
              support emails you sent us—contact us at{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=Privacy%20%26%20Data%20Request`}
                className="text-accent-text underline underline-offset-4 hover:text-accent-hover"
              >
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section id="account-disconnection" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              13. Account Disconnection
            </h2>
            <p>
              You can disconnect your Pinterest account from Moodrop at any
              time:
            </p>
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                <strong>In Moodrop:</strong> Open Moodrop settings and select
                the option to disconnect your Pinterest account, which removes
                stored OAuth tokens, board selections, and local rotation state.
              </li>
              <li>
                <strong>In Pinterest:</strong> Visit your Pinterest{" "}
                <em>Settings &rarr; Security and logins &rarr; Connected apps</em>{" "}
                (or Apps/Permissions settings) and revoke access for Moodrop.
              </li>
              <li>
                <strong>On Android:</strong> To ensure all local files and
                cached images are erased, clear app data via Android{" "}
                <em>Settings &rarr; Apps &rarr; Moodrop &rarr; Storage</em> or
                uninstall Moodrop.
              </li>
            </ol>
          </section>

          <section id="policy-updates" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              14. Policy Updates
            </h2>
            <p>
              We may update this Privacy Policy from time to time to reflect
              improvements in Moodrop, architectural changes (such as future
              optional features), or legal and platform requirements. When we
              make changes, we will update the &ldquo;Last updated&rdquo; date
              at the top of this page. Continued use of Moodrop after an update
              indicates acceptance of the revised policy.
            </p>
          </section>

          <section id="contact-information" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              15. Contact Information
            </h2>
            <p>
              If you have questions about this Privacy Policy, Pinterest OAuth
              handling, or data deletion, please reach out to us:
            </p>
            <div className="rounded-2xl border border-border bg-surface p-5 text-sm">
              <p className="font-medium text-foreground">{SITE_NAME} Support</p>
              <p className="mt-1 text-muted">
                Email:{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-accent-text underline underline-offset-4 hover:text-accent-hover"
                >
                  {SUPPORT_EMAIL}
                </a>
              </p>
              <p className="mt-2">
                <Link
                  href="/contact"
                  className="text-accent-text underline underline-offset-4 hover:text-accent-hover"
                >
                  Visit our Contact &amp; Support page &rarr;
                </Link>
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
