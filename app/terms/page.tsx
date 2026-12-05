import type { Metadata } from "next";
import Link from "next/link";
import { PINTEREST_DISCLAIMER, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the Terms of Service governing your use of Moodrop, the Android wallpaper rotation app for Pinterest boards.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: `Terms of Service | ${SITE_NAME}`,
    description:
      "Terms and conditions governing the use of Moodrop and its website.",
    url: "/terms",
  },
  twitter: {
    card: "summary_large_image",
    title: `Terms of Service | ${SITE_NAME}`,
    description:
      "Terms and conditions governing the use of Moodrop and its website.",
  },
};

const TERMS_SECTIONS = [
  { id: "acceptance", label: "1. Acceptance of Terms" },
  { id: "description", label: "2. Description of the Service" },
  { id: "responsibilities", label: "3. User Responsibilities" },
  { id: "pinterest-disclaimer", label: "4. Pinterest Integration Disclaimer" },
  { id: "intellectual-property", label: "5. Intellectual Property" },
  { id: "third-party-services", label: "6. Third-Party Services" },
  { id: "availability", label: "7. Service Availability" },
  { id: "liability", label: "8. Limitation of Liability" },
  { id: "service-changes", label: "9. Changes to the Service" },
  { id: "terms-changes", label: "10. Changes to Terms" },
  { id: "contact", label: "11. Contact Information" },
] as const;

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
      <header className="max-w-3xl border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
          Legal
        </p>
        <h1 className="display-section mt-3 text-foreground">
          Terms of Service
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          Effective date: December 5, 2026 &middot; Last updated: December 5, 2026
        </p>
        <p className="mt-4 text-base leading-relaxed text-foreground/90">
          Please read these Terms of Service carefully before using the{" "}
          {SITE_NAME} Android application or website.
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[16rem_1fr] lg:items-start">
        <aside className="rounded-2xl border border-border bg-surface p-5 lg:sticky lg:top-24">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Contents
          </h2>
          <nav aria-label="Terms of service sections" className="mt-4">
            <ul className="space-y-2 text-sm">
              {TERMS_SECTIONS.map((sec) => (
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

        <article className="prose-editorial max-w-[68ch] space-y-10 text-base leading-relaxed text-foreground/90">
          <section id="acceptance" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing the {SITE_NAME} website or installing and using the{" "}
              {SITE_NAME} Android application, you agree to be bound by these
              Terms of Service and our{" "}
              <Link
                href="/privacy-policy"
                className="text-accent-text underline underline-offset-4 hover:text-accent-hover"
              >
                Privacy Policy
              </Link>
              . If you do not agree to these terms, please do not use the
              service.
            </p>
          </section>

          <section id="description" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              2. Description of the Service
            </h2>
            <p>
              {SITE_NAME} is an Android utility application that connects with
              your authorized Pinterest account via OAuth, allows you to select
              saved Pinterest boards, and automatically refreshes your Android
              device&apos;s home screen and/or lock screen wallpaper on a
              schedule you configure.
            </p>
          </section>

          <section id="responsibilities" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              3. User Responsibilities
            </h2>
            <p>When using {SITE_NAME}, you agree to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Use the application strictly for lawful, personal, non-commercial
                device wallpaper personalization.
              </li>
              <li>
                Comply with Pinterest&apos;s Terms of Service and community
                guidelines when accessing your Pinterest account and Pins.
              </li>
              <li>
                Respect the copyright, trademark, and intellectual property
                rights of Pin creators and image owners.
              </li>
              <li>
                Refrain from reverse-engineering, interfering with, or abusing
                the OAuth exchange endpoint or underlying Pinterest APIs.
              </li>
            </ul>
          </section>

          <section id="pinterest-disclaimer" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              4. Pinterest Integration Disclaimer
            </h2>
            <p>
              {PINTEREST_DISCLAIMER} Pinterest and the Pinterest marks are
              trademarks of Pinterest, Inc. {SITE_NAME}&apos;s integration
              relies on official Pinterest OAuth and API access authorized
              individually by you.
            </p>
          </section>

          <section id="intellectual-property" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              5. Intellectual Property
            </h2>
            <p>
              The {SITE_NAME} brand name, logo, website copy, visual design, and
              application source code are the intellectual property of{" "}
              {SITE_NAME}. All Pins, photographs, illustrations, and artwork
              displayed through your connected Pinterest boards remain the
              property of their respective creators and rights holders.{" "}
              {SITE_NAME} claims no ownership over any Pinterest content you
              view or apply as a personal wallpaper.
            </p>
          </section>

          <section id="third-party-services" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              6. Third-Party Services
            </h2>
            <p>
              {SITE_NAME} depends on third-party platforms—principally Pinterest
              APIs for board and Pin retrieval, Android system wallpaper and
              background scheduling APIs, and serverless hosting for OAuth
              exchange. We are not responsible for outages, rate limits, API
              deprecations, or policy changes enacted by third-party providers.
            </p>
          </section>

          <section id="availability" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              7. Service Availability
            </h2>
            <p>
              We aim to keep {SITE_NAME} reliable, lightweight, and available,
              but we provide the application and website on an &ldquo;as
              is&rdquo; and &ldquo;as available&rdquo; basis. Background
              wallpaper rotation on Android can also be affected by device
              manufacturer battery optimization, network availability, or
              changes to Pinterest API permissions.
            </p>
          </section>

          <section id="liability" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              8. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, {SITE_NAME} and
              its maintainers shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages, or any loss of data,
              device settings, or access resulting from your use of—or inability
              to use—the application, website, or third-party Pinterest
              integrations.
            </p>
          </section>

          <section id="service-changes" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              9. Changes to the Service
            </h2>
            <p>
              We may modify, update, suspend, or discontinue features of{" "}
              {SITE_NAME} at any time, including adjustments required to maintain
              compatibility with Android versions or Pinterest Developer
              policies.
            </p>
          </section>

          <section id="terms-changes" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              10. Changes to Terms
            </h2>
            <p>
              We may revise these Terms of Service periodically. Updated terms
              will be posted on this page with a revised &ldquo;Last
              updated&rdquo; date. Your continued use of {SITE_NAME} after
              changes become effective constitutes acceptance of the updated
              Terms.
            </p>
          </section>

          <section id="contact" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              11. Contact Information
            </h2>
            <p>
              If you have questions about these Terms of Service, please contact
              us at{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=Moodrop%20Terms%20Inquiry`}
                className="text-accent-text underline underline-offset-4 hover:text-accent-hover"
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              or visit our{" "}
              <Link
                href="/contact"
                className="text-accent-text underline underline-offset-4 hover:text-accent-hover"
              >
                Contact &amp; Support
              </Link>{" "}
              page.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
