"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "トップ", href: "/" },
  { label: "料金・サービス", href: "/#all-inclusive-heading" },
  { label: "スタジオガイド", href: "/guide" },
  { label: "よくある質問", href: "/faq" },
] as const;

export function MobileNavMenu() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setMenuOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      triggerRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href;

  return (
    <div ref={menuRef} className="shrink-0">
      {/* Hamburger button — shown on all screen sizes */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? "nav-menu" : undefined}
        aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
        className="flex size-11 items-center justify-center rounded-md border border-usi-hairline-dark text-usi-cream transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-usi-cream"
      >
        {menuOpen ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Menu className="size-5" aria-hidden="true" />
        )}
      </button>

      {/* Dropdown menu */}
      {menuOpen && (
        <div
          id="nav-menu"
          className="absolute right-4 top-full z-30 mt-2 rounded-md border border-usi-hairline-dark bg-usi-ink p-2 md:right-8"
        >
          <div className="flex flex-col gap-0.5">
            {NAV_ITEMS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center whitespace-nowrap rounded-sm px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-usi-cream ${
                  isActive(href)
                    ? "bg-white/10 text-usi-cream underline underline-offset-4"
                    : "text-usi-cream hover:bg-white/10"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
