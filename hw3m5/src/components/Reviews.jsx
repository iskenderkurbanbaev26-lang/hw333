import ReviewsCard from '../ui/ReviewsCard'

export default function Reviews() {
  const reviews = [
    { id: 1, stars: 5, text: "I can't recommend this podcast enough", author: 'Betty Lacey' },
    { id: 2, stars: 5, text: 'Jacob is the best in the business', author: 'Adam Driver' },
    { id: 3, stars: 5, text: 'A wealth of audio knowledge', author: 'Marcus Brown' },
    { id: 4, stars: 5, text: 'Every episode is a gem!', author: 'Jessica Knowl' },
    { id: 5, stars: 5, text: 'Whoa whoa, let me take some notes!', author: 'Scott Adams' },
    { id: 6, stars: 5, text: "I've upped my game considerably since I started listening", author: 'Steven Blast' },
  ]

  return (
    <section className="reviews-section">
      <div className="subscribe-box">
        <h2>Subscribe for updates</h2>
        <form className="subscribe-form">
          <input type="text" placeholder="Name" className="form-input" />
          <input type="email" placeholder="Email" className="form-input" />
          <button type="submit" className="btn-small">Submit</button>
        </form>
      </div>

      <h2>Reviews</h2>
      <div className="reviews-grid">
        {reviews.map(r => (
          <ReviewsCard key={r.id} review={r} />
        ))}
      </div>
    </section>
  )
}
