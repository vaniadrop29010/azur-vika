import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Volume2, VolumeX, X } from 'lucide-react'

const photos = [
  { src: '/photos/moment-01.jpg', title: 'Тихие вечера', note: 'Там, где время немного замедляется.', className: 'photo-tall' },
  { src: '/photos/moment-02.jpg', title: 'Музыка для двоих', note: 'Несколько нот, которые остаются с нами.', className: 'photo-wide' },
  { src: '/photos/moment-03.jpg', title: 'Маленькие традиции', note: 'Из обычных мгновений складывается целый мир.', className: 'photo-square' },
  { src: '/photos/moment-04.jpg', title: 'Наше пространство', note: 'Место, в котором уютно быть собой.', className: 'photo-wide' },
]

function App() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null)
  const [soundOn, setSoundOn] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <main>
      <motion.div className="reading-progress" style={{ width: progress }} />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="AZUR and VIKA home">A<span>×</span>V</a>
        <nav aria-label="Основная навигация">
          <a href="#moments">Моменты</a>
          <a href="#world">Два мира</a>
          <a href="#letter">Послание</a>
        </nav>
        <button className="sound-toggle" onClick={() => setSoundOn(!soundOn)} aria-label="Переключить звук">
          {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          <span>{soundOn ? 'ЗВУК ВКЛ.' : 'ЗВУК ВЫКЛ.'}</span>
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-grain" />
        <div className="orb orb-red" />
        <div className="orb orb-green" />
        <div className="hero-copy">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
            A PERSONAL STORY · NEW YEAR 2027
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .12 }}>
            AZUR <span className="amp">&</span><br /><span className="green-word">VIKA</span><i className="title-period">.</i>
          </motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: .55 }}>
            Две стихии. Две истории. И целый мир,<br className="desktop-break" /> который становится особенным, когда мы вместе.
          </motion.p>
          <motion.a className="discover-link" href="#moments" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .85 }}>
            <span>ОТКРЫТЬ НАШУ ИСТОРИЮ</span><ArrowDown size={16} />
          </motion.a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-ring ring-one" />
          <div className="hero-ring ring-two" />
          <div className="hero-sigil sigil-red">A</div>
          <div className="hero-sigil sigil-green">V</div>
          <div className="hero-caption"><span>FIRE</span><span>WIND</span></div>
        </div>
        <div className="hero-footer"><span>01 / 05</span><span>MADE OF MOMENTS</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro section-shell">
        <motion.div className="section-kicker" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>01 — НАША ИСТОРИЯ</motion.div>
        <motion.div className="intro-grid" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .8 }}>
          <h2>Не просто<br /><em>фотографии.</em></h2>
          <p>Это маленькие фрагменты нашей жизни. В каждом из них есть что-то своё: тепло, музыка, привычки и моменты, к которым хочется возвращаться.</p>
        </motion.div>
      </section>

      <section className="moments section-shell" id="moments">
        <div className="section-heading">
          <div><p className="section-kicker">02 — КОЛЛЕКЦИЯ МОМЕНТОВ</p><h2>Our <em>moments</em></h2></div>
          <p className="heading-note">Нажми на фотографию,<br />чтобы рассмотреть её ближе.</p>
        </div>
        <div className="photo-grid">
          {photos.map((photo, index) => (
            <motion.button className={`photo-card ${photo.className}`} key={photo.src} onClick={() => setActivePhoto(index)} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .7, delay: index * .08 }}>
              <img src={photo.src} alt={photo.title} onError={(event) => { event.currentTarget.style.opacity = '0' }} />
              <div className="photo-placeholder"><span>YOUR PHOTO</span><small>{String(index + 1).padStart(2, '0')}</small></div>
              <div className="photo-overlay"><div><span>0{index + 1} / 04</span><h3>{photo.title}</h3><p>{photo.note}</p></div><ArrowUpRight size={20} /></div>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="world" id="world">
        <div className="world-glow world-glow-red" />
        <div className="world-glow world-glow-green" />
        <div className="world-content section-shell">
          <p className="section-kicker">03 — TWO WORLDS, ONE STORY</p>
          <h2>Fire <span>meets</span><br /><em>wind.</em></h2>
          <div className="elements">
            <div className="element element-fire"><span className="element-mark">A</span><div><small>THE FIRE DRAGON</small><h3>AZUR</h3><p>Сила. Пламя. Красный свет.</p></div></div>
            <div className="element element-wind"><span className="element-mark">V</span><div><small>THE WIND DRAGON</small><h3>VIKA</h3><p>Свобода. Природа. Изумрудный свет.</p></div></div>
          </div>
        </div>
      </section>

      <section className="letter section-shell" id="letter">
        <p className="section-kicker">04 — ЛИЧНОЕ ПОСЛАНИЕ</p>
        <div className="letter-card">
          <span className="letter-mark">A × V</span>
          <p className="letter-overline">FOR YOU, WITH LOVE</p>
          <h2>Есть вещи,<br />которые <em>не объяснить.</em></h2>
          <p className="letter-copy">И, наверное, самое важное из них — это то, как много может значить один человек. Эта страница создана для тебя. И у каждой её детали есть своя причина.</p>
          <span className="letter-signature">Твой Азур <span>✦</span></span>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand">AZUR <span>&</span> VIKA</div>
        <p>A LITTLE WORLD MADE OF MOMENTS.</p>
        <span>NEW YEAR EDITION · 2027</span>
      </footer>

      {activePhoto !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={photos[activePhoto].title} onClick={() => setActivePhoto(null)}>
          <button className="lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Закрыть"><X /></button>
          <img src={photos[activePhoto].src} alt={photos[activePhoto].title} onClick={(event) => event.stopPropagation()} />
          <div className="lightbox-caption"><span>{photos[activePhoto].title}</span><p>{photos[activePhoto].note}</p></div>
        </div>
      )}
    </main>
  )
}

export default App