"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Pause, Play, RefreshCw } from "lucide-react";
import { WALLPAPER_SHOWCASE } from "@/lib/site";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function WallpaperPhoneShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const isPlaying = userPlaying ?? !prefersReducedMotion;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WALLPAPER_SHOWCASE.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const current = WALLPAPER_SHOWCASE[activeIndex];

  return (
    <div className="relative mx-auto flex w-full max-w-[22.5rem] flex-col items-center">
      {/* Warm editorial backdrop framing */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-6 top-8 bottom-14 -z-10 rounded-[3rem] border border-border bg-surface-muted/80"
      />

      {/* Android Smartphone Frame */}
      <div className="relative w-full max-w-[19rem] rounded-[2.75rem] border-[7px] border-[#1F1B16] bg-[#171411] p-2 shadow-[0_32px_64px_-20px_rgba(31,27,22,0.28)]">
        {/* Top speaker / camera cutout */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-4 z-20 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#171411] ring-2 ring-white/10"
        />

        {/* Phone Screen */}
        <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[2.15rem] bg-[#221E1A]">
          {WALLPAPER_SHOWCASE.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <Image
                key={item.id}
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 290px, 310px"
                priority={index === 0}
                fetchPriority={index === 0 ? "high" : "low"}
                loading={index === 0 ? "eager" : "lazy"}
                aria-hidden={!isActive}
                className={`object-cover transition-opacity duration-700 ease-out ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              />
            );
          })}

          {/* Subtle gradient scrims for crisp lock-screen legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171411]/45 via-transparent to-[#171411]/70"
          />

          {/* Android Lock Screen Overlay */}
          <div className="relative z-10 flex h-full flex-col justify-between p-5 pt-9 text-[#FAF7F2]">
            <div className="text-center">
              <p className="text-[0.6875rem] font-medium tracking-[0.16em] uppercase text-[#FAF7F2]/85">
                {current.clockDate}
              </p>
              <p className="mt-1 font-serif text-5xl font-normal tracking-tight tabular-nums">
                {current.clockTime}
              </p>
            </div>

            {/* Moodrop Active Board Widget */}
            <div className="rounded-2xl border border-white/15 bg-[#171411]/70 px-3.5 py-3 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-[#E5987E]">
                    Moodrop Board
                  </p>
                  <p className="truncate text-sm font-medium text-[#FAF7F2]">
                    {current.boardName}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/12 px-2.5 py-1 text-[0.6875rem] text-[#FAF7F2]/90">
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  {current.intervalLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Carousel Controls (WCAG 2.2.2 Pause, Stop, Hide) */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setUserPlaying(!isPlaying)}
          aria-label={
            isPlaying
              ? "Pause automatic wallpaper preview"
              : "Play automatic wallpaper preview"
          }
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>

        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label="Select wallpaper preview"
        >
          {WALLPAPER_SHOWCASE.map((item, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={selected}
                aria-label={`Preview ${item.boardName} wallpaper`}
                className={`min-h-9 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  selected
                    ? "border-foreground bg-foreground text-[#FAF7F2]"
                    : "border-border bg-surface text-muted hover:text-foreground"
                }`}
              >
                {item.styleTag}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
