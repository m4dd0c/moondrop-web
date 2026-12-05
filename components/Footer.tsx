import Image from "next/image";
import Link from "next/link";
import { PINTEREST_DISCLAIMER, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-muted/60 text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-foreground"
            >
              <Image
                src="/logo.svg"
                alt=""
                width={30}
                height={30}
                unoptimized
                className="h-7.5 w-7.5 rounded-lg"
              />
              <span className="font-serif text-xl font-medium tracking-tight">
                {SITE_NAME}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Your saved inspiration. Your wallpaper. An independent Android
              application turning curated Pinterest boards into calm,
              automatically refreshing phone wallpapers.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-foreground/85 transition-colors hover:text-accent-text"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-foreground/85 transition-colors hover:text-accent-text"
                >
                  How it works
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="text-foreground/85 transition-colors hover:text-accent-text"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/#preview"
                  className="text-foreground/85 transition-colors hover:text-accent-text"
                >
                  App preview
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal and support" className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Legal &amp; Support
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-foreground/85 transition-colors hover:text-accent-text"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-foreground/85 transition-colors hover:text-accent-text"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-foreground/85 transition-colors hover:text-accent-text"
                >
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-accent-text underline decoration-border underline-offset-4 transition-colors hover:text-accent-hover"
                >
                  {SUPPORT_EMAIL}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-7 text-xs leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{PINTEREST_DISCLAIMER}</p>
          <p className="shrink-0">&copy; 2026 {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
