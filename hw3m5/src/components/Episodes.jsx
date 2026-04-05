import episodes1 from '../img/episodes1.png'
import episodes2 from '../img/episodes2.png'
import episodes3 from '../img/episodes3.png'
export default function Episodes() {
  const episodes = [
    {
      id: 1,
      img: episodes1,
      type: 'Gear',
      episodeNumber: 3,
      title: 'Should you get outboard audio gear?',
      description: 'Is hardware really worth it when it comes to podcasting? The answer is...it depends. Here’s our reasons on why you might want to consider picking something up.'
    },
    {
      id: 2,
      img: episodes2,
      type: 'Tips & Tricks',
      episodeNumber: 1,
      title: 'Mic tricks to take you to the next level',
      description: 'Stop rolling with those default settings on your mic. These small tweaks will take you from sounding good to great.'
    },
    {
      id: 3,
      img: episodes3,
      type: 'Gear',
      episodeNumber: 2,
      title: 'The best microphone under $200',
      description: 'With so many microphones on the market, how are you supposed to know what’s the best? Take a look at our top picks.'
    },
  ]
  return (
    <section className='episodes-section'>
      <div className='episodes-header'>
        <h2>Latest episodes</h2>
        <button className='btn-small'>View all episodes</button>
      </div>

      <div className='episode-list'>
        {episodes.map((episode) => (
          <article key={episode.id} className='episode-card'>
            <div className='episode-img'>
              <img src={episode.img} alt={episode.title} />
            </div>
            <div className='episode-content'>
              <div className='pill'>{episode.type}</div>
              <div className='episode-number'>Episode {episode.episodeNumber}</div>
              <h3 className='episode-title'>{episode.title}</h3>
              <p className='episode-desc'>{episode.description}</p>
              <button className='btn-small'>View Episode Details</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}