import type { Metadata } from "next";
import Link from "next/link";
import {
  Bug,
  Clock,
  KeyRound,
  Mail,
  MessageSquare,
  Trash2,
} from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { PINTEREST_DISCLAIMER, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Contact Moodrop support for general inquiries, bug reports, Pinterest connection troubleshooting, wallpaper scheduling questions, or data deletion requests.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact & Support | ${SITE_NAME}`,
    description:
      "Public support and contact information for Moodrop users and Pinterest reviewers.",
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact & Support | ${SITE_NAME}`,
    description:
      "Public support and contact information for Moodrop users and Pinterest reviewers.",
  },
};

const SUPPORT_TOPICS = [
  {
    icon: MessageSquare,
    title: "General inquiries",
    description:
      "Questions about Moodrop's upcoming Android release, supported Android versions, or Pinterest Developer verification.",
    subject: "General Inquiry — Moodrop",
    actionLabel: "Send general inquiry",
  },
  {
    icon: Bug,
    title: "Bug reports",
    description:
      "Spotted unexpected behavior or a visual glitch? Share your Android device model, OS version, and steps to reproduce.",
    subject: "Bug Report — Moodrop",
    actionLabel: "Report a bug",
  },
  {
    icon: KeyRound,
    title: "Pinterest connection issues",
    description:
      "Having trouble authorizing your Pinterest account, loading boards, or refreshing OAuth access? Let us know what step failed.",
    subject: "Pinterest Connection Issue — Moodrop",
    actionLabel: "Get connection help",
  },
  {
    icon: Clock,
    title: "Wallpaper scheduling issues",
    description:
      "Wallpapers not rotating on schedule? Include your Android manufacturer and battery optimization settings so we can help.",
    subject: "Wallpaper Scheduling Issue — Moodrop",
    actionLabel: "Report scheduling issue",
  },
  {
    icon: Trash2,
    title: "Data deletion requests",
    description:
      "All Moodrop v1 tokens, preferences, and cached images live locally on your device, and you can also email us for deletion verification or support-thread removal.",
    subject: "Data Deletion Request — Moodrop",
    actionLabel: "Request data deletion",
  },
] as const;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
      <header className="max-w-3xl border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
          Contact &amp; Support
        </p>
        <h1 className="display-section mt-3 text-foreground">
          We&apos;re here to help.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          Whether you are an Android user testing Moodrop, waiting for launch,
          or a Pinterest reviewer verifying application details, reach our team
          directly by email.
        </p>

        {/* Primary Email Card */}
        <div className="mt-8 flex flex-col justify-between gap-5 rounded-[1.75rem] border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-background text-accent-text">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Primary Support Email
              </p>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="mt-1 inline-block font-serif text-2xl font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent-text"
              >
                {SUPPORT_EMAIL}
              </a>
              <p className="mt-1 text-sm text-muted">
                Direct email support &mdash; no accounts or forms required.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CopyEmailButton />
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=Moodrop%20Support`}
              className="pressable inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-dark px-6 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-foreground"
            >
              <Mail className="h-4 w-4 text-[#E5987E]" aria-hidden="true" />
              <span>Email Support</span>
            </a>
          </div>
        </div>
      </header>

      {/* Support Topics */}
      <section aria-labelledby="topics-heading" className="mt-14">
        <h2
          id="topics-heading"
          className="font-serif text-2xl font-medium text-foreground sm:text-3xl"
        >
          How can we assist?
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
          Choose a topic below to open a pre-addressed email in your mail client.
        </p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SUPPORT_TOPICS.map((topic) => {
            const Icon = topic.icon;
            const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(topic.subject)}`;
            return (
              <li
                key={topic.title}
                className="flex flex-col justify-between rounded-[1.75rem] border border-border bg-surface p-7"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-accent-text">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-foreground">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {topic.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <a
                    href={mailtoHref}
                    className="pressable inline-flex items-center gap-1.5 text-sm font-medium text-accent-text underline underline-offset-4 hover:text-accent-hover"
                  >
                    <span>{topic.actionLabel}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Self-service Data Deletion & Pinterest Reviewer Note */}
      <section className="mt-14 grid gap-6 rounded-[2rem] border border-border bg-surface-muted/70 p-7 sm:p-10 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="font-serif text-xl font-medium text-foreground">
            Removing local data &amp; disconnecting Pinterest
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Because Moodrop v1 stores encrypted OAuth tokens, board IDs,
            preferences, and cached images directly on your Android device, you
            can remove your data immediately by disconnecting Pinterest inside
            Moodrop, revoking access in Pinterest&apos;s Connected Apps
            settings, or clearing app storage / uninstalling Moodrop.
          </p>
          <p className="text-sm">
            <Link
              href="/privacy-policy#account-disconnection"
              className="font-medium text-accent-text underline underline-offset-4 hover:text-accent-hover"
            >
              See step-by-step disconnection instructions &rarr;
            </Link>
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-serif text-xl font-medium text-foreground">
            Independent application notice
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            {PINTEREST_DISCLAIMER} For Pinterest Developer review inquiries or
            OAuth verification questions, please email{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=Pinterest%20Developer%20Review%20%E2%80%94%20Moodrop`}
              className="text-accent-text underline underline-offset-4 hover:text-accent-hover"
            >
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
