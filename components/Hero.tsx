import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowDownRight, Smartphone } from "lucide-react";
import { WallpaperPhoneShowcase } from "./WallpaperPhoneShowcase";

function delayStyle(
  delayMs: number,
  enterY = 10,
  durationMs = 560,
  enterScale = 1
): CSSProperties {
  return {
    ["--delay" as string]: `${delayMs}ms`,
    ["--enter-y" as string]: `${enterY}px`,
    ["--enter-duration" as string]: `${durationMs}ms`,
    ["--enter-scale" as string]: enterScale,
  };
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 md:pt-16 md:pb-24 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <div className="space-y-8">
          <div
            style={delayStyle(0)}
            className="hero-stagger-fade inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent"
            />
            <span>Android Wallpaper Companion</span>
          </div>

          <div className="space-y-5">
            <h1
              style={delayStyle(0, 12, 580)}
              className="hero-stagger-item display-hero text-foreground"
            >
              Your saved inspiration.{" "}
              <span className="block italic font-normal text-accent-text">
                Your wallpaper.
              </span>
            </h1>

            <p
              style={delayStyle(80, 8, 500)}
              className="hero-stagger-item max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
            >
              Turn your favorite Pinterest Pins into automatically rotating phone
              wallpapers.
            </p>
          </div>

          <div
            style={delayStyle(140, 6, 460)}
            className="hero-stagger-item flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="#preview"
              className="pressable inline-flex min-h-12 items-center gap-2.5 rounded-full bg-dark px-6 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-foreground"
            >
              <Smartphone
                className="h-4 w-4 text-[#E5987E]"
                aria-hidden="true"
              />
              <span>Coming soon to Android</span>
            </Link>

            <Link
              href="#how-it-works"
              className="pressable inline-flex min-h-12 items-center gap-1.5 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground hover:bg-surface-muted"
            >
              <span>How it works</span>
              <ArrowDownRight
                className="h-4 w-4 text-accent-text"
                aria-hidden="true"
              />
            </Link>
          </div>

          <dl
            style={delayStyle(190, 4, 420)}
            className="hero-stagger-item grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6 text-xs sm:text-sm"
          >
            <div>
              <dt className="font-medium text-foreground">Curated boards</dt>
              <dd className="mt-0.5 text-muted">Pin-to-screen sync</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Quiet cadence</dt>
              <dd className="mt-0.5 text-muted">Custom refresh intervals</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Local-first</dt>
              <dd className="mt-0.5 text-muted">Encrypted on-device</dd>
            </div>
          </dl>
        </div>

        <div
          style={delayStyle(60, 10, 620, 0.975)}
          className="hero-stagger-item"
        >
          <WallpaperPhoneShowcase />
        </div>
      </div>
    </section>
  );
}
