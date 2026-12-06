import Link from "next/link";
import { Mail, Smartphone } from "lucide-react";
import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section className="py-20 md:py-28">
      <Reveal>
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted">
            <Smartphone
              className="h-3.5 w-3.5 text-accent-text"
              aria-hidden="true"
            />
            <span>Android app coming soon</span>
          </div>

          <h2 className="display-section mt-6 text-foreground">
            A calmer, more personal screen every time you unlock your phone.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Moodrop for Android is currently in active development. Have
            questions about upcoming availability, Pinterest integration, or
            privacy? Reach out anytime.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="pressable inline-flex min-h-12 items-center gap-2 rounded-full bg-dark px-7 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-foreground"
            >
              <Mail className="h-4 w-4 text-[#E5987E]" aria-hidden="true" />
              <span>Contact &amp; Support</span>
            </Link>

            <Link
              href="/terms"
              className="pressable inline-flex min-h-12 items-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground hover:bg-surface-muted"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
