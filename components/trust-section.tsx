import Link from "next/link";

export function TrustSection() {
  return (
    <>
      <section aria-labelledby="production-style-heading" className="border-t border-usi-hairline-dark bg-usi-ink text-usi-cream">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-12 md:py-24 lg:px-16">
          <p className="flex items-center gap-5 font-mono text-[11px] tracking-[0.22em] text-usi-cream-muted">
            ONE ENGINEER <span aria-hidden="true" className="h-px flex-1 bg-usi-hairline-dark" />
          </p>
          <h2 id="production-style-heading" className="mt-12 text-[clamp(2.6rem,6vw,5.25rem)] max-[360px]:text-[2.3rem] font-light leading-[1.28] tracking-tight md:mt-16">
            <span className="block">録る人が、</span><span className="block pl-[1em] font-medium">仕上げる人。</span>
          </h2>
          <p className="mt-9 max-w-md text-pretty text-sm leading-loose text-usi-cream-muted md:ml-auto md:mt-12 md:text-base">
            録音から仕上げまで、<span className="inline-block">担当が変わることはありません。</span><br />
            収録中に共有したイメージや、<span className="inline-block">歌声のニュアンスを、</span><span className="inline-block">そのまま音づくりに活かします。</span>
          </p>
        </div>
      </section>

      <section aria-labelledby="record-to-master-heading" className="bg-[#e6e8e6] text-usi-text">
        <div className="mx-auto max-w-6xl px-6 py-10 md:px-12 md:py-14 lg:px-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-usi-text-muted">Record to Master</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 id="record-to-master-heading" className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <span className="text-lg font-medium md:text-xl">完成音源を当日お持ち帰り</span>
              <span className="whitespace-nowrap text-5xl font-medium leading-none tracking-tight tabular-nums md:text-6xl">
                99<span className="text-2xl md:text-3xl">%</span><span className="ml-1.5 text-base tracking-normal">以上</span>
              </span>
            </h2>
            <Link href="/faq#time" className="inline-flex min-h-11 items-center text-xs text-usi-text-muted underline underline-offset-4 hover:text-usi-accent-strong">収録時間についてのFAQ</Link>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-usi-hairline pt-4">
            <p className="text-sm text-usi-text-muted">初心者歓迎・完全予約制。<span className="inline-block">プロ品質を、想像より身近に。</span></p>
            <Link href="/guide" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4 hover:text-usi-accent-strong">
              初めての方へ・ご利用ガイド
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
