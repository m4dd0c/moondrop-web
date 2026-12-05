const STEPS = [
  {
    number: "01",
    title: "Connect",
    headline: "Connect your Pinterest account securely.",
    detail:
      "Authorize Moodrop through Pinterest OAuth so you never share your Pinterest password. You stay in control of access at every step.",
  },
  {
    number: "02",
    title: "Choose",
    headline: "Select the Pinterest boards that inspire you.",
    detail:
      "Pick one signature moodboard or combine several collections—architecture, ceramics, typography, or travel—into a unified rotation.",
  },
  {
    number: "03",
    title: "Enjoy",
    headline:
      "Let Moodrop automatically refresh your phone wallpaper with images you love.",
    detail:
      "Set your preferred interval and wake up to a thoughtful, high-resolution wallpaper curated from your own taste.",
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-b border-border bg-surface/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
              How it works
            </p>
            <h2 className="display-section text-foreground">
              From saved Pins to a living canvas.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted">
            Designed to feel effortless once configured—no daily downloading,
            manual cropping, or cluttered gallery folders.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between rounded-[1.75rem] border border-border bg-background p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span className="font-serif text-3xl font-normal text-accent-text">
                    {step.number}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {step.title}
                  </span>
                </div>

                <h3 className="display-sub mt-6 text-foreground">
                  {step.headline}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
