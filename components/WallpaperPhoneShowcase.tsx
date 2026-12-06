"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  Image as ImageIcon,
  MessageCircle,
  Pause,
  Play,
  RefreshCw,
  Smartphone,
} from "lucide-react";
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
  const [screenMode, setScreenMode] = useState<"lock" | "home">("lock");
  const [isDragging, setIsDragging] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const isPlaying = userPlaying ?? !prefersReducedMotion;

  const dragLayerRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startTime: number;
    currentDx: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startTime: 0,
    currentDx: 0,
  });

  useEffect(() => {
    if (!isPlaying || isDragging) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WALLPAPER_SHOWCASE.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPlaying, isDragging]);

  const current = WALLPAPER_SHOWCASE[activeIndex];

  const stepWallpaper = (delta: number) => {
    setActiveIndex(
      (prev) => (prev + delta + WALLPAPER_SHOWCASE.length) % WALLPAPER_SHOWCASE.length
    );
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || dragStateRef.current.active) return;
    // Ignore drags starting on interactive buttons inside the screen
    if ((event.target as HTMLElement).closest("button")) return;

    const layer = dragLayerRef.current;
    if (!layer) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    layer.getAnimations().forEach((anim) => anim.cancel());

    dragStateRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startTime: performance.now(),
      currentDx: 0,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== event.pointerId) return;

    const rawDx = event.clientX - state.startX;
    // Direct 1:1 tracking with gentle rubber-band damping past +/- 110px
    const dampedDx =
      Math.abs(rawDx) <= 110
        ? rawDx
        : Math.sign(rawDx) * (110 + (Math.abs(rawDx) - 110) * 0.35);

    state.currentDx = dampedDx;
    const layer = dragLayerRef.current;
    if (layer) {
      layer.style.transform = `translate3d(${dampedDx}px, 0, 0) rotate(${dampedDx * 0.022}deg)`;
    }
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== event.pointerId) return;

    const dx = state.currentDx;
    const elapsed = Math.max(1, performance.now() - state.startTime);
    const velocity = Math.abs(dx) / elapsed;

    state.active = false;
    state.pointerId = null;
    state.currentDx = 0;
    setIsDragging(false);

    if (Math.abs(dx) >= 48 || velocity > 0.28) {
      stepWallpaper(dx < 0 ? 1 : -1);
    }

    const layer = dragLayerRef.current;
    if (!layer) return;

    if (prefersReducedMotion) {
      layer.style.transform = "";
      return;
    }

    const currentTransform =
      layer.style.transform || "translate3d(0px, 0, 0) rotate(0deg)";
    const anim = layer.animate(
      [
        { transform: currentTransform },
        { transform: "translate3d(0px, 0, 0) rotate(0deg)" },
      ],
      {
        duration: 280,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      }
    );
    anim.onfinish = () => {
      layer.style.transform = "";
    };
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[23.5rem] flex-col items-center">
      {/* Warm architectural arch backdrop */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-6 top-6 bottom-16 -z-10 rounded-t-[11rem] rounded-b-[2.5rem] border border-border bg-surface-muted/85"
      />

      {/* Screen Mode Switcher (Lock vs Home) */}
      <div
        role="group"
        aria-label="Phone screen preview mode"
        className="mb-4 inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1 shadow-xs"
      >
        <button
          type="button"
          onClick={() => setScreenMode("lock")}
          aria-pressed={screenMode === "lock"}
          className={`pressable min-h-9 rounded-full px-3.5 py-1 text-xs font-medium ${
            screenMode === "lock"
              ? "bg-foreground text-[#FAF7F2]"
              : "text-muted hover:text-foreground"
          }`}
        >
          Lock screen
        </button>
        <button
          type="button"
          onClick={() => setScreenMode("home")}
          aria-pressed={screenMode === "home"}
          className={`pressable min-h-9 rounded-full px-3.5 py-1 text-xs font-medium ${
            screenMode === "home"
              ? "bg-foreground text-[#FAF7F2]"
              : "text-muted hover:text-foreground"
          }`}
        >
          Home screen
        </button>
      </div>

      {/* Android Smartphone Frame with Gesture Swipe Surface */}
      <div className="relative flex w-full items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => stepWallpaper(-1)}
          aria-label="Previous wallpaper preview"
          className="pressable hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground hover:bg-surface-muted sm:inline-flex"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          style={{ touchAction: "pan-y" }}
          aria-label="Interactive Android wallpaper preview. Swipe horizontally or use the controls below to switch boards."
          className="relative w-full max-w-[18.75rem] cursor-grab select-none rounded-[2.75rem] border-[7px] border-[#1F1B16] bg-[#171411] p-2 shadow-[0_32px_64px_-20px_rgba(31,27,22,0.3)] active:cursor-grabbing"
        >
          {/* Top speaker / camera cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-4 z-30 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#171411] ring-2 ring-white/10"
          />

          {/* Phone Screen Viewport */}
          <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[2.15rem] bg-[#221E1A]">
            <div ref={dragLayerRef} className="relative h-full w-full">
              {WALLPAPER_SHOWCASE.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <Image
                    key={item.id}
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 280px, 300px"
                    priority={index === 0}
                    fetchPriority={index === 0 ? "high" : "low"}
                    loading={index === 0 ? "eager" : "lazy"}
                    draggable={false}
                    aria-hidden={!isActive}
                    className={`object-cover transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "pointer-events-none scale-[1.03] opacity-0"
                    }`}
                  />
                );
              })}

              {/* Subtle gradient scrims for crisp legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171411]/45 via-transparent to-[#171411]/72"
              />

              {/* Android Lock Screen Layer */}
              <div
                aria-hidden={screenMode !== "lock"}
                className={`absolute inset-0 z-10 flex flex-col justify-between p-5 pt-9 text-[#FAF7F2] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  screenMode === "lock"
                    ? "scale-100 opacity-100"
                    : "pointer-events-none scale-[0.98] opacity-0"
                }`}
              >
                <div className="text-center">
                  <p className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-[#FAF7F2]/85">
                    {current.clockDate}
                  </p>
                  <p className="mt-1 font-serif text-5xl font-normal tracking-tight tabular-nums">
                    {current.clockTime}
                  </p>
                </div>

                {/* Moodrop Lock Widget */}
                <div className="overflow-hidden rounded-2xl border border-white/18 bg-[#171411]/70 backdrop-blur-md">
                  {/* Linear progress hairline for rotation interval */}
                  <div className="h-0.5 w-full bg-white/10">
                    <div
                      key={current.id}
                      data-paused={!isPlaying || isDragging ? "true" : "false"}
                      className="wallpaper-progress-bar h-full w-full bg-[#E5987E]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3.5 py-3">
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

              {/* Android Home Screen Layer */}
              <div
                aria-hidden={screenMode !== "home"}
                className={`absolute inset-0 z-10 flex flex-col justify-between p-4 pt-10 text-[#FAF7F2] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  screenMode === "home"
                    ? "scale-100 opacity-100"
                    : "pointer-events-none scale-[0.98] opacity-0"
                }`}
              >
                {/* At-a-glance Android widget */}
                <div className="rounded-2xl border border-white/15 bg-[#171411]/55 px-4 py-3 backdrop-blur-md">
                  <p className="text-[0.6875rem] font-medium text-[#FAF7F2]/80">
                    {current.clockDate} &middot; {current.clockTime}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#FAF7F2]">
                    <Smartphone className="h-3.5 w-3.5 text-[#E5987E]" aria-hidden="true" />
                    <span>{current.boardName}</span>
                  </p>
                </div>

                {/* Minimal Android Dock */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-full border border-white/15 bg-[#171411]/55 px-4 py-2 text-[0.6875rem] text-[#FAF7F2]/85 backdrop-blur-md">
                    <span>Active Pin</span>
                    <span className="text-[#E5987E]">{current.styleTag}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5 rounded-2xl border border-white/15 bg-[#171411]/65 p-2.5 backdrop-blur-md">
                    {[MessageCircle, Compass, ImageIcon, Camera].map((Icon, i) => (
                      <div
                        key={i}
                        aria-hidden="true"
                        className="flex aspect-square items-center justify-center rounded-xl bg-white/14 text-[#FAF7F2]"
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => stepWallpaper(1)}
          aria-label="Next wallpaper preview"
          className="pressable hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground hover:bg-surface-muted sm:inline-flex"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Accessible Carousel Controls (WCAG 2.2.2 Pause, Stop, Hide + >=44px touch targets) */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setUserPlaying(!isPlaying)}
          aria-label={
            isPlaying
              ? "Pause automatic wallpaper preview"
              : "Play automatic wallpaper preview"
          }
          className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground hover:bg-surface-muted"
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
          className="flex flex-wrap items-center justify-center gap-1.5"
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
                className={`pressable min-h-11 rounded-full border px-3.5 py-2 text-xs font-medium ${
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

      <p className="mt-2.5 text-center text-[0.75rem] text-muted">
        Drag phone preview sideways or pick a style
      </p>
    </div>
  );
}
