import React from 'react'

export default function ReviewsCard({ review }) {
  // expected review: { id, stars, text, author }
  return (
    <article className="review-card" aria-label={`Review by ${review.author}`}>
      <div className="review-stars">{'31F'.repeat(Math.max(0, review.stars || 5))}</div>
      <p className="review-text">{review.text}</p>
      <p className="review-author">{review.author}</p>
    </article>
  )
}
