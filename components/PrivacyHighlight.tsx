import Link from "next/link";
import { ArrowRight, KeyRound, Lock, Smartphone } from "lucide-react";
import { Reveal } from "./Reveal";

const PRIVACY_PILLARS = [
  {
    icon: KeyRound,
    title: "Explicit Pinterest OAuth",
    body: "Moodrop only reads your boards and Pins after you explicitly authorize access through Pinterest OAuth. You can disconnect anytime.",
  },
  {
    icon: Smartphone,
    title: "On-device storage first",
    body: "Your selected board IDs, recent Pin history, wallpaper preferences, and temporary image cache remain locally on your Android device.",
  },
  {
    icon: Lock,
    title: "Encrypted tokens, no v1 account",
    body: "Access and refresh tokens are stored encrypted on-device. Stateless serverless OAuth exchange keeps the Client Secret out of the APK without persisting your tokens.",
  },
] as const;

export function PrivacyHighlight() {
  return (
    <section
      id="privacy"
      className="scroll-mt-20 border-b border-border py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[2.25rem] border border-border bg-surface p-8 sm:p-12 lg:p-16">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
              <div className="space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                  Privacy &amp; trust
                </p>
                <h2 className="display-section text-foreground">
                  Your inspiration stays yours.
                </h2>
                <p className="text-base leading-relaxed text-muted sm:text-lg">
                  Moodrop is designed with privacy in mind, keeping user
                  preferences and wallpaper management on your device wherever
                  possible. No Moodrop account is required for v1, and we do not
                  include behavioral analytics or ad tracking.
                </p>

                <div className="pt-2">
                  <Link
                    href="/privacy-policy"
                    className="pressable inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-foreground hover:text-[#FAF7F2]"
                  >
                    <span>Read our full Privacy Policy</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <ul className="space-y-5">
                {PRIVACY_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      className="flex gap-4 rounded-2xl border border-border bg-background p-5"
                    >
                      <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-muted text-accent-text">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-medium text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
