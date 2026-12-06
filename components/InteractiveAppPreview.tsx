"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Check, Clock, Layers, RefreshCw, Wifi } from "lucide-react";
import { WALLPAPER_SHOWCASE } from "@/lib/site";

const BOARD_ITEMS = [
  {
    id: "architecture",
    name: "Travertine & Sun",
    pins: 48,
    imageSrc: "/images/wallpaper-architecture.jpg",
    imageAlt: "Thumbnail for Travertine and Sun Pinterest board",
  },
  {
    id: "botanical",
    name: "Quiet Ceramics",
    pins: 32,
    imageSrc: "/images/wallpaper-botanical.jpg",
    imageAlt: "Thumbnail for Quiet Ceramics Pinterest board",
  },
  {
    id: "coastal",
    name: "Aegean Horizon",
    pins: 27,
    imageSrc: "/images/wallpaper-coastal.jpg",
    imageAlt: "Thumbnail for Aegean Horizon Pinterest board",
  },
] as const;

const INTERVAL_OPTIONS = [
  { id: "1h", label: "1h", readout: "Every hour", nextIn: "Next in 42m" },
  { id: "6h", label: "6h", readout: "Every 6 hours", nextIn: "Next in 4h 12m" },
  { id: "12h", label: "12h", readout: "Every 12 hours", nextIn: "Next in 9h 20m" },
  { id: "daily", label: "Daily", readout: "Once daily", nextIn: "Tomorrow 07:00" },
] as const;

const TARGET_SURFACES = [
  "Home & Lock screen",
  "Home screen only",
  "Lock screen only",
] as const;

export function InteractiveAppPreview() {
  const [selectedBoards, setSelectedBoards] = useState<string[]>([
    "architecture",
    "botanical",
  ]);
  const [intervalId, setIntervalId] = useState<(typeof INTERVAL_OPTIONS)[number]["id"]>("6h");
  const [surfaceIndex, setSurfaceIndex] = useState(0);
  const [wifiOnly, setWifiOnly] = useState(true);
  const [activeWallpaperId, setActiveWallpaperId] = useState<string>("abstract");
  const [isMaskingSwap, setIsMaskingSwap] = useState(false);
  const swapTimerRef = useRef<number | null>(null);

  const triggerWallpaperSwap = (nextId: string) => {
    if (nextId === activeWallpaperId) return;
    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    setIsMaskingSwap(true);
    setActiveWallpaperId(nextId);
    swapTimerRef.current = window.setTimeout(() => {
      setIsMaskingSwap(false);
    }, 200);
  };

  const toggleBoard = (id: string) => {
    setSelectedBoards((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== id);
      }
      triggerWallpaperSwap(id);
      return [...prev, id];
    });
  };

  const handleRefreshNow = () => {
    const pool = WALLPAPER_SHOWCASE.map((item) => item.id);
    const currentIdx = pool.indexOf(activeWallpaperId);
    const nextId = pool[(currentIdx + 1) % pool.length];
    triggerWallpaperSwap(nextId);
  };

  const currentWallpaper =
    WALLPAPER_SHOWCASE.find((item) => item.id === activeWallpaperId) ??
    WALLPAPER_SHOWCASE[3];

  const currentInterval =
    INTERVAL_OPTIONS.find((item) => item.id === intervalId) ??
    INTERVAL_OPTIONS[1];

  return (
    <>
      {/* Live Interactive Application Screens */}
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {/* Screen 1: Board Picker */}
        <article className="flex flex-col justify-between rounded-[2rem] border border-border-dark bg-dark-surface p-6">
          <div>
            <div className="flex items-center justify-between text-xs text-[#BDB4AA]">
              <span className="font-medium uppercase tracking-[0.12em]">
                Screen 01
              </span>
              <span>Boards</span>
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-[#171411] p-5">
              <p className="font-serif text-lg text-[#F6F1EA]">Choose boards</p>
              <p className="mt-1 text-xs text-[#BDB4AA]">
                {selectedBoards.length}{" "}
                {selectedBoards.length === 1 ? "board" : "boards"} active in
                rotation
              </p>

              <ul className="mt-4 space-y-2.5">
                {BOARD_ITEMS.map((board) => {
                  const active = selectedBoards.includes(board.id);
                  return (
                    <li key={board.id}>
                      <button
                        type="button"
                        onClick={() => toggleBoard(board.id)}
                        aria-pressed={active}
                        className={`pressable flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left ${
                          active
                            ? "border-[#C65D3B]/65 bg-[#C65D3B]/18"
                            : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Image
                            src={board.imageSrc}
                            alt={board.imageAlt}
                            width={40}
                            height={40}
                            loading="lazy"
                            className="h-10 w-10 rounded-lg object-cover"
                          />
                          <div>
                            <p className="text-sm font-medium text-[#F6F1EA]">
                              {board.name}
                            </p>
                            <p className="text-xs text-[#BDB4AA]">
                              {board.pins} Pins
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-full border transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                            active
                              ? "scale-100 border-accent bg-accent text-[#FAF7F2]"
                              : "scale-95 border-white/25 bg-transparent text-transparent"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="mt-5 space-y-1">
            <h3 className="font-serif text-lg font-medium text-[#F6F1EA]">
              Curated board selection
            </h3>
            <p className="text-sm text-[#BDB4AA]">
              Tap boards above to toggle which Pinterest collections feed your
              wallpaper rotation.
            </p>
          </div>
        </article>

        {/* Screen 2: Rotation Schedule */}
        <article className="flex flex-col justify-between rounded-[2rem] border border-border-dark bg-dark-surface p-6">
          <div>
            <div className="flex items-center justify-between text-xs text-[#BDB4AA]">
              <span className="font-medium uppercase tracking-[0.12em]">
                Screen 02
              </span>
              <span>Cadence</span>
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-[#171411] p-5">
              <p className="font-serif text-lg text-[#F6F1EA]">
                Rotation schedule
              </p>
              <p className="mt-1 text-xs text-[#BDB4AA]">
                Stored locally on your Android device
              </p>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                  <div className="flex items-center justify-between text-xs text-[#BDB4AA]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock
                        className="h-3.5 w-3.5 text-[#E5987E]"
                        aria-hidden="true"
                      />
                      Refresh interval
                    </span>
                    <span className="font-medium text-[#F6F1EA]">
                      {currentInterval.readout}
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label="Choose refresh interval"
                    className="mt-2.5 grid grid-cols-4 gap-1.5 text-center text-[0.6875rem]"
                  >
                    {INTERVAL_OPTIONS.map((opt) => {
                      const selected = opt.id === intervalId;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setIntervalId(opt.id)}
                          aria-pressed={selected}
                          className={`pressable min-h-9 rounded-lg py-1.5 font-medium ${
                            selected
                              ? "bg-accent font-semibold text-[#FAF7F2]"
                              : "bg-white/6 text-[#BDB4AA] hover:bg-white/12 hover:text-[#F6F1EA]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSurfaceIndex((prev) => (prev + 1) % TARGET_SURFACES.length)
                  }
                  className="pressable flex min-h-11 w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs hover:bg-white/[0.07]"
                >
                  <span className="inline-flex items-center gap-2 text-[#F6F1EA]">
                    <Layers
                      className="h-3.5 w-3.5 text-[#E5987E]"
                      aria-hidden="true"
                    />
                    Apply to
                  </span>
                  <span className="text-[#BDB4AA]">
                    {TARGET_SURFACES[surfaceIndex]}
                  </span>
                </button>

                <div className="flex min-h-11 items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs">
                  <span className="inline-flex items-center gap-2 text-[#F6F1EA]">
                    <Wifi
                      className="h-3.5 w-3.5 text-[#E5987E]"
                      aria-hidden="true"
                    />
                    Download on Wi-Fi only
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={wifiOnly}
                    aria-label="Download on Wi-Fi only"
                    onClick={() => setWifiOnly((prev) => !prev)}
                    className={`pressable relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      wifiOnly ? "bg-accent" : "bg-white/20"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-5 w-5 rounded-full bg-[#FAF7F2] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        wifiOnly ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-1">
            <h3 className="font-serif text-lg font-medium text-[#F6F1EA]">
              Customizable intervals
            </h3>
            <p className="text-sm text-[#BDB4AA]">
              Tune rotation cadence, target surfaces, and Wi-Fi fetching to fit
              your battery and data preferences.
            </p>
          </div>
        </article>

        {/* Screen 3: Current Wallpaper Card */}
        <article className="flex flex-col justify-between rounded-[2rem] border border-border-dark bg-dark-surface p-6">
          <div>
            <div className="flex items-center justify-between text-xs text-[#BDB4AA]">
              <span className="font-medium uppercase tracking-[0.12em]">
                Screen 03
              </span>
              <span>Now Active</span>
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-[#171411] p-5">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#221E1A]">
                <Image
                  key={currentWallpaper.id}
                  src={currentWallpaper.imageSrc}
                  alt={`Preview of active ${currentWallpaper.boardName} wallpaper inside Moodrop`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 320px"
                  loading="lazy"
                  className={`object-cover transition-[opacity,filter,transform] duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isMaskingSwap
                      ? "scale-[1.015] opacity-80 blur-[2px]"
                      : "scale-100 opacity-100 blur-0"
                  }`}
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-xs text-[#E5987E]">
                    {currentWallpaper.boardName}
                  </p>
                  <p className="truncate text-sm font-medium text-[#F6F1EA]">
                    {TARGET_SURFACES[surfaceIndex]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRefreshNow}
                  className="pressable inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-3 py-1.5 text-xs font-medium text-[#F6F1EA] hover:bg-white/15"
                >
                  <RefreshCw
                    className="h-3 w-3 text-[#E5987E]"
                    aria-hidden="true"
                  />
                  <span>Refresh</span>
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[0.6875rem] text-[#BDB4AA]">
                <span>{currentInterval.nextIn}</span>
                <span>{wifiOnly ? "Wi-Fi only" : "Any network"}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-1">
            <h3 className="font-serif text-lg font-medium text-[#F6F1EA]">
              On-device cache &amp; control
            </h3>
            <p className="text-sm text-[#BDB4AA]">
              Preview what&apos;s active, skip to another Pin with a tap, or
              pause rotation whenever you want to keep a favorite.
            </p>
          </div>
        </article>
      </div>

      {/* Aesthetic Wallpaper Gallery */}
      <div className="mt-20 border-t border-border-dark pt-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5987E]">
              Aesthetic styles
            </p>
            <h3 className="display-sub mt-2 text-[#F6F1EA]">
              Every moodboard finds its frame.
            </h3>
          </div>
          <p className="max-w-md text-sm text-[#BDB4AA]">
            Select any aesthetic below to preview it inside Screen 03—from
            sun-washed architecture to botanical studies and tactile reliefs.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {WALLPAPER_SHOWCASE.map((item) => {
            const isPreviewed = item.id === activeWallpaperId;
            return (
              <li key={item.id} className="group space-y-3">
                <button
                  type="button"
                  onClick={() => triggerWallpaperSwap(item.id)}
                  aria-pressed={isPreviewed}
                  aria-label={`Preview ${item.boardName} (${item.styleTag}) in active screen`}
                  className={`pressable relative block aspect-[9/16] w-full overflow-hidden rounded-[1.5rem] border bg-dark-surface text-left ${
                    isPreviewed
                      ? "border-[#E5987E] ring-2 ring-[#E5987E]/40"
                      : "border-border-dark"
                  }`}
                >
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 45vw, 260px"
                    loading="lazy"
                    className="hover-zoom-image object-cover"
                  />
                </button>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#E5987E]">
                    {item.styleTag}
                  </p>
                  <p className="mt-0.5 font-serif text-base text-[#F6F1EA]">
                    {item.boardName}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#BDB4AA]">
                    {item.caption}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
