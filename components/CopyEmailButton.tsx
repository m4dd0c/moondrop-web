"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { SUPPORT_EMAIL } from "@/lib/site";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const timerRef = useRef<number | null>(null);
  const blurTimerRef = useRef<number | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
    } catch {
      // Fallback if clipboard API is unavailable
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (blurTimerRef.current) window.clearTimeout(blurTimerRef.current);

    setTransitioning(true);
    blurTimerRef.current = window.setTimeout(() => {
      setCopied(true);
      setTransitioning(false);
    }, 90);

    timerRef.current = window.setTimeout(() => {
      setTransitioning(true);
      blurTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        setTransitioning(false);
      }, 90);
    }, 2200);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="pressable inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
      >
        <span
          className={`inline-flex items-center gap-2 transition-[filter,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            transitioning ? "opacity-60 blur-[2px]" : "opacity-100 blur-0"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-accent-text" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>Copy email</span>
            </>
          )}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${SUPPORT_EMAIL} copied to clipboard` : ""}
      </span>
    </>
  );
}
