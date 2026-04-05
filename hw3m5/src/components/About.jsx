import hostImg from '../img/Jacob Paulaner.png'

export default function About() {
  return (
    <section className="about-section" aria-label="About host">
      <div className="about-content">
        <p className="overline">Meet your host</p>
        <h2 className="about-name">Jacob Paulaner</h2>
        <p className="about-bio">Jacob has a background in audio engineering, and has been podcasting since the early days. He's here to help you level up your game by sharing everything he's learned along the way.</p>
      </div>
      <div className="about-image">
        <img src={hostImg} alt="Jacob Paulaner" />
      </div>
    </section>
  )
}
