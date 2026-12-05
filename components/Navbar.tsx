"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastCollapsedWidthRef = useRef<number>(0);
  const isWideRef = useRef<boolean>(false);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const measure = () => {
      const currentWidth = header.clientWidth;
      if (!isWideRef.current && currentWidth <= lastCollapsedWidthRef.current) {
        return;
      }

      const wasOpen =
        !isWideRef.current &&
        typeof menu.matches === "function" &&
        menu.matches(":popover-open");

      header.classList.add("is-measuring", "is-wide");
      menu.removeAttribute("popover");

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

      if (fitsInline) {
        isWideRef.current = true;
      } else {
        isWideRef.current = false;
        lastCollapsedWidthRef.current = currentWidth;
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // Ignore if popover state changed concurrently
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    // Initial measurement
    measure();

    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(header);
    observer.observe(menu);

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = () => {
    const menu = menuRef.current;
    if (
      menu &&
      !isWideRef.current &&
      typeof menu.hidePopover === "function" &&
      menu.matches(":popover-open")
    ) {
      try {
        menu.hidePopover();
      } catch {
        // Ignore if already hidden
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md"
    >
      <div
        ref={innerRef}
        className="header-inner mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-full py-1 pr-2 text-foreground transition-colors hover:text-accent-text"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={32}
            height={32}
            unoptimized
            className="h-8 w-8 rounded-[9px]"
          />
          <span className="font-serif text-xl font-medium tracking-tight">
            Moodrop
          </span>
        </Link>

        <nav className="site-nav flex items-center" aria-label="Primary">
          <button
            className="menu-button inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menu</span>
          </button>

          <ul id="site-menu" ref={menuRef} popover="auto" className="site-menu">
            {NAV_LINKS.map((item) => {
              const isCurrent =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.startsWith("/#")
                    ? false
                    : pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={handleLinkClick}
                    aria-current={isCurrent ? "page" : undefined}
                    className="nav-link block whitespace-nowrap rounded-full border border-transparent px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-muted/70 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
