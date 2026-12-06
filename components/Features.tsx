import {
  Clock,
  LayoutGrid,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Reveal } from "./Reveal";

const FEATURES = [
  {
    icon: LayoutGrid,
    title: "Pinterest board integration",
    description:
      "Browse your authorized Pinterest boards inside Moodrop and choose exactly which collections feed your wallpaper rotation.",
  },
  {
    icon: RefreshCw,
    title: "Automatic wallpaper rotation",
    description:
      "Moodrop quietly updates your Android home screen, lock screen, or both in the background using reliable system scheduling.",
  },
  {
    icon: Clock,
    title: "Customizable wallpaper intervals",
    description:
      "Pick a rhythm that matches your day—refresh every few hours, once each morning, or on a relaxed weekly cadence.",
  },
  {
    icon: Smartphone,
    title: "On-device wallpaper management",
    description:
      "Board selections, recent Pin history, wallpaper preferences, and temporary image caches stay locally on your phone.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-focused architecture",
    description:
      "OAuth tokens are encrypted on your device, no separate Moodrop account is required, and no behavioral analytics are collected in v1.",
  },
] as const;

const FEATURE_DELAYS = [0, 60, 105, 140, 165] as const;

export function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-b border-border py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
              Thoughtful capabilities
            </p>
            <h2 className="display-section text-foreground">
              Built for calm personalization, not noisy feeds.
            </h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Every feature in Moodrop serves one quiet goal: letting the
              visual inspiration you already curate breathe on the screen you
              look at most.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            const spanClass = idx < 2 ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <li key={feature.title} className={spanClass}>
                <Reveal delayMs={FEATURE_DELAYS[idx]} className="h-full">
                  <div className="h-full rounded-[1.75rem] border border-border bg-surface p-7 transition-colors duration-200 hover:border-foreground/30 sm:p-8">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-background text-accent-text">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
