import { fetchReviews } from '@/lib/reviews-api'
import { ReviewList } from './review-list'

export async function ReviewsSection() {
  // Do not embed withdrawn reviews in immutable assets. Vercel retains its 24h ISR.
  const initial = process.env.USI_STATIC === '1' ? null : await fetchReviews(3)
  const snapshot = initial && { total_count: initial.total_count, average_rating: initial.average_rating, reviews: initial.reviews.map(({rating, comment, reviewer_name, created_at}) => ({rating, comment, reviewer_name, created_at})) }
  return <ReviewList initial={snapshot} />
}
