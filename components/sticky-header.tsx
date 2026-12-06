import Image from "next/image";
import Link from "next/link";
import { MobileNavMenu } from "@/components/mobile-nav-menu";

// USDL 4.0 × REC Campaign header — unified across all pages
export function StickyHeader() {
  return (
    <header data-rec-header className="sticky top-0 z-40 w-full border-b border-usi-hairline-dark bg-usi-ink/95 backdrop-blur-md">
      <nav
        className="relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:h-[68px] md:px-8"
        aria-label="サイトナビゲーション"
      >
        {/* Brand icon — USI favicon links to top page */}
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 rounded-sm transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-usi-cream max-[360px]:gap-1.5 sm:gap-3"
          aria-label="USI新河岸音楽工務所 トップへ"
        >
          <Image
            src="/images/usi-logo.png"
            alt=""
            width={40}
            height={40}
            className="size-9 shrink-0 max-[360px]:size-8 sm:size-10"
            priority
          />
          <span className="grid gap-1 whitespace-nowrap">
            <span lang="en" className="font-sans text-[12px] font-semibold leading-none tracking-[0.3em] text-usi-cream max-[360px]:text-[11px] max-[360px]:tracking-[0.2em] sm:text-[15px]">UNITED STUDIO INC</span>
            <span className="text-xs leading-none tracking-[0.08em] text-usi-cream-muted">新河岸音楽工務所</span>
          </span>
        </Link>

        {/* Hamburger menu — all screen sizes */}
        <MobileNavMenu />
      </nav>
    </header>
  );
}
