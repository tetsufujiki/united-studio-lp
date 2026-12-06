"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function StickyCTABar() {
  const isHome = usePathname() === "/";
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const header = document.querySelector<HTMLElement>("[data-rec-header]");
    const heroBooking = document.querySelector<HTMLElement>('[data-booking-position="hero"]');
    const inlineBookings = Array.from(document.querySelectorAll<HTMLElement>("[data-inline-booking]"));
    const safeEdge = document.querySelector<HTMLElement>("[data-rec-dock-clearance]");
    if (!header || !heroBooking || !safeEdge) return;
    let frame = 0;

    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const headerBottom = header!.getBoundingClientRect().bottom;
        const dockTop = safeEdge!.getBoundingClientRect().top;
        const passedHero = heroBooking!.getBoundingClientRect().bottom <= headerBottom;
        const inlineVisible = passedHero && inlineBookings.some((link) => {
          const { top, bottom } = link.getBoundingClientRect();
          return top >= headerBottom && bottom <= dockTop;
        });
        setIsVisible(passedHero && !inlineVisible);
      });
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(header);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [isHome]);

  if (!isHome) return null;

  return (
    <>
      <div data-rec-dock-clearance aria-hidden="true" className="pointer-events-none invisible fixed bottom-0 h-[calc(var(--rec-dock-height)+env(safe-area-inset-bottom))]" />
      {isVisible && (
        <div data-sticky-cta className="fixed inset-x-0 bottom-0 z-40 border-t border-usi-hairline-dark bg-usi-ink/95 px-4 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] backdrop-blur-md md:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <span className="hidden text-sm text-usi-cream-muted sm:block">レコーディングのご予約</span>
            <a
              data-booking-position="sticky"
              href="https://reserve.united-studio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-md bg-usi-booking px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-usi-booking-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-usi-cream sm:w-auto"
            >
              空き状況・料金を見る
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
