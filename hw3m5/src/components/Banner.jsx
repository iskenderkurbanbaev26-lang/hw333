import bgBanner from '../img/bannerBg.png'
import apps from '../img/apps.png'

export default function Banner() {
  return (
    <section className='hero'>
      <div className='hero-left'>
        <img src={bgBanner} alt="podcast host" />
      </div>

      <div className='hero-right'>
        <h1>
          Take your podcast to the <span className='underline-accent'>next</span> <strong>level</strong>
        </h1>
        <p style={{color: 'rgba(255,255,255,0.75)', marginTop: '8px'}}>Listen on</p>
        <div className='platforms'>
          <img src={apps} alt="platforms" style={{height: '28px'}} />
        </div>
      </div>
    </section>
  )
}