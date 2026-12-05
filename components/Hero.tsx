import Link from "next/link";
import { ArrowDownRight, Smartphone } from "lucide-react";
import { WallpaperPhoneShowcase } from "./WallpaperPhoneShowcase";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 md:pt-16 md:pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="animate-editorial-enter space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent"
            />
            <span>Android Wallpaper Companion</span>
          </div>

          <div className="space-y-5">
            <h1 className="display-hero text-foreground">
              Your saved inspiration.{" "}
              <span className="block italic font-normal text-accent-text">
                Your wallpaper.
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Turn your favorite Pinterest Pins into automatically rotating phone
              wallpapers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#preview"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-dark px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-foreground"
            >
              <Smartphone className="h-4 w-4 text-[#E5987E]" aria-hidden="true" />
              <span>Coming soon to Android</span>
            </Link>

            <Link
              href="#how-it-works"
              className="inline-flex min-h-12 items-center gap-1.5 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
            >
              <span>How it works</span>
              <ArrowDownRight className="h-4 w-4 text-accent-text" aria-hidden="true" />
            </Link>
          </div>

          <dl className="grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6 text-xs sm:text-sm">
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

        <div className="animate-editorial-enter">
          <WallpaperPhoneShowcase />
        </div>
      </div>
    </section>
  );
}
