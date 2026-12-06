import { InteractiveAppPreview } from "./InteractiveAppPreview";
import { Reveal } from "./Reveal";

export function AppPreview() {
  return (
    <section
      id="preview"
      className="scroll-mt-20 border-b border-border-dark bg-dark py-20 text-[#F6F1EA] md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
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
              Designed for Android with Material clarity, warm surface tones,
              and interactive controls that stay out of your art&apos;s way.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={70}>
          <InteractiveAppPreview />
        </Reveal>
      </div>
    </section>
  );
}
