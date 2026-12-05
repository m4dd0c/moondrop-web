import Image from "next/image";
import { Check, Clock, Layers, RefreshCw, Wifi } from "lucide-react";
import { WALLPAPER_SHOWCASE } from "@/lib/site";

export function AppPreview() {
  return (
    <section
      id="preview"
      className="scroll-mt-20 border-b border-border-dark bg-dark py-20 text-[#F6F1EA] md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5987E]">
              App preview
            </p>
            <h2 className="display-section text-[#F6F1EA]">
              A quiet interface built around your imagery.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#BDB4AA] sm:text-base">
            Designed for Android with Material clarity, warm surface tones, and
            simple controls that stay out of your art&apos;s way.
          </p>
        </div>

        {/* Application Screens */}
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
                <p className="font-serif text-lg text-[#F6F1EA]">
                  Choose boards
                </p>
                <p className="mt-1 text-xs text-[#BDB4AA]">
                  2 boards active in rotation
                </p>

                <ul className="mt-4 space-y-2.5">
                  <li className="flex items-center justify-between rounded-xl border border-[#C65D3B]/60 bg-[#C65D3B]/15 px-3.5 py-2.5">
                    <div className="flex items-center gap-3">
                      <Image
                        src="/images/wallpaper-architecture.jpg"
                        alt="Thumbnail for Travertine and Sun Pinterest board"
                        width={40}
                        height={40}
                        loading="lazy"
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#F6F1EA]">
                          Travertine &amp; Sun
                        </p>
                        <p className="text-xs text-[#BDB4AA]">48 Pins</p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[#FAF7F2]"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </li>

                  <li className="flex items-center justify-between rounded-xl border border-[#C65D3B]/60 bg-[#C65D3B]/15 px-3.5 py-2.5">
                    <div className="flex items-center gap-3">
                      <Image
                        src="/images/wallpaper-botanical.jpg"
                        alt="Thumbnail for Quiet Ceramics Pinterest board"
                        width={40}
                        height={40}
                        loading="lazy"
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#F6F1EA]">
                          Quiet Ceramics
                        </p>
                        <p className="text-xs text-[#BDB4AA]">32 Pins</p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[#FAF7F2]"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </li>

                  <li className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                    <div className="flex items-center gap-3">
                      <Image
                        src="/images/wallpaper-coastal.jpg"
                        alt="Thumbnail for Aegean Horizon Pinterest board"
                        width={40}
                        height={40}
                        loading="lazy"
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#F6F1EA]/85">
                          Aegean Horizon
                        </p>
                        <p className="text-xs text-[#BDB4AA]">27 Pins</p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-6 w-6 rounded-full border border-white/25"
                    />
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-5 space-y-1">
              <h3 className="font-serif text-lg font-medium text-[#F6F1EA]">
                Curated board selection
              </h3>
              <p className="text-sm text-[#BDB4AA]">
                Toggle individual Pinterest boards in or out of your wallpaper
                rotation anytime.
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
                        <Clock className="h-3.5 w-3.5 text-[#E5987E]" aria-hidden="true" />
                        Refresh interval
                      </span>
                      <span className="font-medium text-[#F6F1EA]">Every 6 hours</span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center text-[0.6875rem]">
                      <span className="rounded-lg bg-white/5 py-1.5 text-[#BDB4AA]">
                        1h
                      </span>
                      <span className="rounded-lg bg-accent py-1.5 font-semibold text-[#FAF7F2]">
                        6h
                      </span>
                      <span className="rounded-lg bg-white/5 py-1.5 text-[#BDB4AA]">
                        12h
                      </span>
                      <span className="rounded-lg bg-white/5 py-1.5 text-[#BDB4AA]">
                        Daily
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-xs">
                    <span className="inline-flex items-center gap-2 text-[#F6F1EA]">
                      <Layers className="h-3.5 w-3.5 text-[#E5987E]" aria-hidden="true" />
                      Apply to
                    </span>
                    <span className="text-[#BDB4AA]">Home &amp; Lock screen</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-xs">
                    <span className="inline-flex items-center gap-2 text-[#F6F1EA]">
                      <Wifi className="h-3.5 w-3.5 text-[#E5987E]" aria-hidden="true" />
                      Download on Wi-Fi only
                    </span>
                    <span className="rounded-full bg-[#C65D3B]/25 px-2.5 py-0.5 font-medium text-[#E5987E]">
                      Enabled
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-1">
              <h3 className="font-serif text-lg font-medium text-[#F6F1EA]">
                Customizable intervals
              </h3>
              <p className="text-sm text-[#BDB4AA]">
                Tune rotation cadence, target surfaces, and Wi-Fi-friendly
                fetching to fit your battery and data preferences.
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
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/wallpaper-abstract.jpg"
                    alt="Preview of an active tactile abstract wallpaper inside Moodrop"
                    fill
                    sizes="(max-width: 1024px) 90vw, 320px"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#E5987E]">Tactile Forms</p>
                    <p className="text-sm font-medium text-[#F6F1EA]">
                      Current Home &amp; Lock
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#F6F1EA]">
                    <RefreshCw className="h-3 w-3 text-[#E5987E]" aria-hidden="true" />
                    Next in 4h 12m
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-1">
              <h3 className="font-serif text-lg font-medium text-[#F6F1EA]">
                On-device cache &amp; control
              </h3>
              <p className="text-sm text-[#BDB4AA]">
                Preview what&apos;s currently active, skip to another Pin
                instantly, or pause rotation whenever you want to keep a favorite.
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
              From sun-washed architecture to botanical studies and sculptural
              abstracts, Moodrop adapts naturally to what you pin.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {WALLPAPER_SHOWCASE.map((item) => (
              <li key={item.id} className="group space-y-3">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] border border-border-dark bg-dark-surface">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 45vw, 260px"
                    loading="lazy"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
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
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
