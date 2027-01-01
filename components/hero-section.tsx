import { ChevronDown } from "lucide-react";
import { getImageProps } from "next/image";

export function HeroSection() {
  const common = { fill: true, sizes: "100vw", alt: "" };
  const mobile = getImageProps({ ...common, src: "/assets/studio-mobile.jpg" }).props;
  const desktop = getImageProps({ ...common, src: "/assets/studio-desktop.jpg",
    loading: "eager", fetchPriority: "high", className: "object-cover object-center",
    style: { filter: "brightness(0.62) contrast(1.05) saturate(0.9)" },
  }).props;
  return (
    <section id="hero" className="relative min-h-[85svh] overflow-hidden bg-usi-ink md:min-h-[90svh]">
      <div className="pointer-events-none absolute inset-0">
        <picture>
          <source media="(width < 48rem)" srcSet={mobile.srcSet ?? mobile.src} sizes={mobile.sizes} />
          <img {...desktop} alt="" />
        </picture>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,15,20,0.92) 0%, rgba(13,15,20,0.55) 40%, rgba(13,15,20,0.35) 70%, rgba(13,15,20,0.45) 100%)" }} />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[85svh] max-w-6xl flex-col justify-end px-6 pb-20 pt-36 max-[360px]:px-4 max-[360px]:pb-10 max-[360px]:pt-20 md:min-h-[90svh] md:justify-center md:px-12 md:pb-24 md:pt-32 lg:px-16">
        <div className="max-w-3xl">
          <p className="text-xs leading-relaxed tracking-wide text-usi-cream/75 sm:text-sm">
            秘密基地のようなスタジオへ
          </p>
          <h1 className="mt-6 text-balance text-[clamp(1.8rem,5.2vw,3.5rem)] font-bold leading-[1.3] tracking-tight text-usi-cream max-[360px]:mt-4 max-[360px]:text-[1.55rem] md:mt-8">
            録るだけで終わらない。<br />
            完成まで、その日に。
          </h1>
          <p className="mt-6 max-w-xl max-[360px]:mt-4 text-pretty text-sm leading-relaxed text-usi-cream/85 md:text-base">
            東京都板橋区の、エンジニア付き<wbr /><span className="inline-block">レコーディングスタジオです。</span><br />
            ボーカルのみの録音にも対応し、ミックス・<span className="inline-block">マスタリングまで</span>一人のエンジニアが<span className="inline-block">担当します。</span>
          </p>
          <div className="mt-9 flex flex-col gap-3 max-[360px]:mt-5 sm:flex-row sm:items-center md:mt-10">
            <a data-booking-position="hero" href="https://reserve.united-studio.com" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-usi-booking px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-usi-booking-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-usi-cream md:min-h-[52px] md:text-base">
              空き状況・料金確認・予約
            </a>
            <a href="https://page.line.me/568repew" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md border border-usi-cream/30 px-7 py-3 text-sm font-medium text-usi-cream transition-colors hover:border-usi-cream/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-usi-cream md:min-h-[52px] md:text-base">
              LINEで相談
            </a>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:flex" aria-hidden="true">
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-usi-cream/50">Scroll</span>
            <ChevronDown className="h-4 w-4 text-usi-cream/50" />
          </div>
        </div>
      </div>
    </section>
  );
}
