"use client"
import { useEffect, useState } from 'react'
import type { Review } from '@/lib/reviews-api'
import Link from 'next/link'
import { ReviewCard } from '@/components/review-card'

const RESERVE_REVIEWS_URL =
  process.env.NEXT_PUBLIC_RESERVE_URL
    ? `${process.env.NEXT_PUBLIC_RESERVE_URL}/reviews`
    : 'https://reserve.united-studio.com/reviews'


type Snapshot = { reviews: Omit<Review,'id'>[], total_count: number, average_rating?: number }
export function ReviewList({ initial }: { initial: Snapshot | null }) {
  const [live, setLive] = useState(initial)
  useEffect(() => {
    if (initial) return
    const abort = new AbortController()
    fetch('/api/reviews', { cache: 'no-store', signal: abort.signal })
      .then(async r => {
        if (!r.ok) return
        const snapshot = await r.json()
        if (Array.isArray(snapshot.reviews)) setLive(snapshot)
      }).catch(() => {})
    return () => abort.abort()
  }, [initial])
  const {reviews, total_count} = live ?? {reviews: [], total_count: 0}
  // Use live total if available; fall back to a conservative display value.
  const displayCount = total_count > 0 ? total_count : null
  const average = live?.average_rating
  const rating = displayCount && typeof average === 'number' && average >= 1 && average <= 5
    ? average.toFixed(1) : null

  return (
    <section className="relative bg-usi-sand-soft">

      <div className="mx-auto max-w-6xl px-6 py-20 md:px-12 md:py-28 lg:px-16">
        {/* Section header */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-usi-text-muted">
              Reviews
            </span>
            <span className="h-px flex-1 bg-usi-hairline" />
          </div>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <h2 className="text-3xl font-light tracking-tight text-usi-text md:text-4xl">
              お客様のレビュー
            </h2>

            {/* Review-count anchor */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {rating && (
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map(i => (
                      <span key={i} className="relative text-lg leading-none text-usi-hairline">
                        ★
                        <span className="absolute inset-y-0 left-0 overflow-hidden text-usi-accent-strong"
                          style={{ width: Math.min(1, Math.max(0, Number(rating) - i)) * 100 + '%' }}>★</span>
                      </span>
                    ))}
                  </div>
                  <span className="font-semibold tabular-nums text-usi-text">
                    <span className="sr-only">5点満点中、平均</span>{rating}
                  </span>
                </div>
              )}
              <p className="flex items-baseline gap-1.5 text-usi-text">
                {displayCount !== null && (
                  <span className="text-3xl font-bold tracking-tight md:text-4xl">
                    {displayCount}
                  </span>
                )}
                <span className="text-sm font-light tracking-wide text-usi-text-muted md:text-base">
                  {displayCount !== null ? '件のレビュー' : 'レビュー多数'}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Review cards */}
        {reviews.length > 0 ? (
          <div className="mb-12 grid grid-cols-1 gap-7 md:mb-16 md:grid-cols-3 md:gap-8 lg:gap-12">
            {reviews.map((review, index) => (
              <ReviewCard key={index} review={{...review,id:String(index)}} />
            ))}
          </div>
        ) : (
          /* Fallback: API not yet available */
          <div className="mb-12 md:mb-16">
            {process.env.NODE_ENV !== 'production' && (
              <p className="text-center text-sm text-usi-text-muted">
                レビューを読み込めませんでした（API未接続 — reserve サイトの /api/public/reviews を確認してください）
              </p>
            )}
          </div>
        )}

        {/* "すべてのレビューを見る" — unchanged link target */}
        <div className="flex justify-start">
          <Link
            href={RESERVE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 border border-usi-text/25 px-8 py-3.5 text-sm font-medium text-usi-text transition-colors duration-200 hover:border-usi-text/60 hover:bg-white md:text-base"
          >
            すべてのレビューを見る
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
