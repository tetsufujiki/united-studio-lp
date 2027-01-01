import { Check, Banknote, CreditCard, Smartphone, Sun, Moon } from "lucide-react";
import { twoHourPricing } from "../lib/rec-pricing.mjs";

export function CtaSection() {
  const pricing = twoHourPricing(process.env.REC_PRICE_EDITION);
  return (
    <section aria-labelledby="all-inclusive-heading" className="relative bg-[#26292d] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-12 lg:px-16">
        <div className="mb-9 md:mb-12">
          <p className="flex items-center gap-4 text-xs font-semibold tracking-widest text-usi-cream-muted">
            <span className="h-px w-8 bg-usi-accent" aria-hidden="true" />
            料金・サービス
          </p>
          <h2 id="all-inclusive-heading" className="mt-6 scroll-mt-24 text-3xl font-semibold leading-[1.4] tracking-tight text-usi-cream sm:text-4xl">
            <span className="inline-block">録音も、</span><span className="inline-block">仕上げも、</span><span className="inline-block">撮影も。</span><br />
            この料金に。
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-usi-cream-muted md:text-base">
            はじめての歌録りも、作品づくりも。エンジニアと完成まで進める、2時間のセッション。
          </p>
        </div>

        <div className="bg-[#fafaf8]">
          <div className="grid gap-8 px-5 py-8 sm:px-8 md:gap-10 md:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
            <div>
              <p className="inline-flex items-center gap-2 border border-usi-accent/40 bg-usi-accent/10 px-3 py-1.5 text-sm font-semibold text-usi-text">
                <Check aria-hidden="true" className="h-4 w-4 text-usi-accent" />
                エンジニア付き
              </p>
              <p className="mt-6 text-lg font-semibold text-usi-text">2時間の予約（税込）</p>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-1 font-bold leading-none tracking-tight text-usi-text">
                <span className="text-3xl font-medium text-usi-accent md:text-4xl">¥</span>
                <span className="text-[clamp(3.5rem,8vw,5rem)] tabular-nums">14,000</span>
                <span className="ml-1 text-2xl font-medium">〜</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-usi-text-muted">
                {pricing.condition}{!pricing.hourly && <span className="inline-block">（1月31日ご利用分まで）</span>}
              </p>
              <p className="mt-1 text-sm text-usi-text">
                <span className="inline-block">初回LINEクーポン適用で</span>{" "}
                <strong className="inline-block text-base tabular-nums text-usi-booking sm:text-lg">¥12,000〜</strong>
              </p>
            </div>

            <div className="min-w-0 border-t border-usi-hairline pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h3 className="text-base font-semibold text-usi-text md:text-lg">
                この料金に、ここまで含まれます。
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-x-3 gap-y-3 min-[375px]:grid-cols-[auto_1fr] sm:grid-cols-2">
                {['レコーディング', '編集', 'ピッチ・リズム修正', 'ミックス', 'マスタリング', '撮影'].map((item) => (
                  <li key={item} className="flex min-w-0 items-center gap-1.5 sm:gap-2.5 text-sm font-medium leading-relaxed text-usi-text md:text-base">
                    <Check className="h-4 w-4 shrink-0 text-usi-accent" strokeWidth={2} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-usi-text-muted">
                ご予約時間内で、録音から仕上げ・撮影まで、ご希望に合わせて時間を配分します。
              </p>
            </div>
          </div>

          <div className="grid gap-8 border-t border-usi-hairline px-3 py-7 min-[375px]:px-5 sm:px-8 md:py-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-10">
            <div className="min-w-0">
              {pricing.hourly && (
                <p className="mb-2 text-sm leading-relaxed text-usi-text">
                  <strong className="inline-block text-base">ご予約は2時間から。</strong>
                  <span className="inline-block">料金は1時間ごとに計算します。</span>
                </p>
              )}
              <table className="w-full table-fixed border-collapse text-left text-sm max-[375px]:text-[13px]">
                <caption className="mb-3 text-pretty text-left text-xs font-medium leading-relaxed text-usi-text-muted">
                  {pricing.caption}
                </caption>
                <thead>
                  <tr className="border-b border-usi-hairline text-xs text-usi-text-muted">
                    <th scope="col" className="w-[41%] py-3 font-medium">{pricing.column}</th>
                    <th scope="col" className="py-3 text-right font-semibold text-[#44535c]">平日</th>
                    <th scope="col" className="py-3 text-right font-semibold text-[#67544b]">土日祝</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums text-usi-text">
                  {pricing.rows.map(({ start, weekday, weekend }, index) => {
                    const Icon = index === 0 ? Sun : Moon;
                    return (
                      <tr key={start} className="border-b border-usi-hairline last:border-0">
                        <th scope="row" className="py-3 font-normal text-usi-text-muted">
                          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                            <Icon aria-hidden="true" className="hidden h-4 w-4 shrink-0 min-[375px]:block" strokeWidth={1.5} />
                            {start}
                          </span>
                        </th>
                        <td className="py-3 text-right font-semibold text-[#44535c]">{weekday}</td>
                        <td className="py-3 text-right font-semibold text-[#67544b]">{weekend}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {pricing.notice && (
                <p className="mt-3 whitespace-pre-line text-balance text-sm leading-relaxed text-usi-text">{pricing.notice}</p>
              )}
            </div>

            <div className="flex min-w-0 flex-col justify-center border-t border-usi-hairline pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {pricing.hourly && (
                <p className="text-base font-semibold leading-relaxed text-usi-text md:text-lg">
                  日時を選ぶと、<span className="inline-block">合計料金を確認できます。</span>
                </p>
              )}
              <a
                href="https://reserve.united-studio.com/book?plan=9d4360eb-70d2-490c-82ec-970da927c1e3"
                data-inline-booking
                className="group mt-5 inline-flex min-h-14 w-full lg:w-fit items-center justify-center rounded-md bg-usi-booking px-5 py-4 text-sm font-semibold leading-relaxed text-white transition-colors hover:bg-usi-booking-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-usi-accent-strong md:text-base"
              >
                2時間の空き状況を見る
              </a>
              <a
                data-inline-booking
                href="https://reserve.united-studio.com/"
                className="mt-1 inline-flex min-h-11 items-center justify-center rounded-md text-sm font-medium text-usi-text underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-usi-accent-strong lg:self-start"
              >
                3時間以上・全コースの料金を見る
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OnlineBookingSection({ newTone = false }: { newTone?: boolean } = {}) {
  return (
    <section aria-labelledby="online-booking-heading" className={`${newTone ? 'bg-white' : 'bg-usi-sand-soft'} py-16 md:py-20`}>
      <div className="mx-auto max-w-6xl px-6 md:px-12 lg:px-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-usi-text-muted">Online Booking</p>
          <h2 id="online-booking-heading" className={`mt-5 text-2xl font-bold leading-snug tracking-tight ${newTone ? 'text-usi-ink' : 'text-usi-text'} md:text-3xl`}>
            予約も、スタジオ体験の一部です。
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-usi-text-muted md:text-base">
            空き状況も、料金も、その場で確認。<br />
            日時を選んで、そのままオンライン予約。
          </p>
        </div>
        <div className="lg:justify-self-end">
          <a data-inline-booking href="https://reserve.united-studio.com/" target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-usi-booking px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-usi-booking-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-usi-accent md:text-base lg:w-auto">
            空き状況・料金を確認する
          </a>
        </div>
        </div>
        <div className="mt-10 border-t border-usi-hairline pt-7 md:mt-12 md:flex md:items-center md:justify-between md:gap-8">
          <h3 className="text-lg font-semibold text-usi-text md:text-xl">お支払い方法</h3>
          <ul className="mt-4 flex flex-wrap gap-3 md:mt-0">
            {[
              { label: '現金', icon: Banknote },
              { label: 'クレジットカード', icon: CreditCard },
              { label: '電子マネー', icon: Smartphone },
            ].map(({ label, icon: Icon }) => (
              <li key={label} className={`inline-flex min-h-12 items-center gap-2.5 border border-usi-hairline ${newTone ? 'bg-usi-sand-soft' : 'bg-white/60'} px-4 py-3 text-sm font-semibold text-usi-text md:text-base`}>
                <Icon className="h-5 w-5 shrink-0 text-usi-accent" strokeWidth={1.5} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
