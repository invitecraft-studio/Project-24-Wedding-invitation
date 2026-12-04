import { useEffect, useMemo, useRef, useState } from 'react'
import { W, SCENES, EVENTS, DAY, im } from './data.js'

const bgv = (n, pos) => ({ '--bg': `url(${im(n)})`, '--pos': pos || 'center' })
const Letters = ({ t, o = 0 }) => (
  <span className="letters" aria-label={t}>{[...t].map((c, i) => <span key={i} className="ch" aria-hidden="true" style={{ '--c': i + o }}>{c === ' ' ? '\u00A0' : c}</span>)}</span>
)
const addToCalendar = (e) => {
  const d = e.start.replace(/[-:]/g, '')
  const t = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:${e.title} – ${W.groom} & ${W.bride}\nDTSTART;TZID=Asia/Kolkata:${d}\nDURATION:PT3H\nLOCATION:${W.venueName}\\, ${W.city}\nEND:VEVENT\nEND:VCALENDAR`
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = `${e.id}.ics`; a.click()
}
function useCountdown(iso) {
  const [t, setT] = useState(() => new Date(iso) - new Date())
  useEffect(() => { const id = setInterval(() => setT(new Date(iso) - new Date()), 1000); return () => clearInterval(id) }, [iso])
  const s = Math.max(0, Math.floor(t / 1000))
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
}

function Sparkles() {
  const r = useRef()
  useEffect(() => {
    const c = r.current, x = c.getContext('2d'); let w, h, ps = [], raf
    const rs = () => { w = c.width = innerWidth; h = c.height = innerHeight
      ps = Array.from({ length: innerWidth < 700 ? 35 : 80 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + .4, v: Math.random() * .5 + .1, a: Math.random() * 6.28 })) }
    rs(); addEventListener('resize', rs)
    const loop = () => { x.clearRect(0, 0, w, h)
      for (const p of ps) { p.y -= p.v; p.a += .03; if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w }
        x.globalAlpha = .3 + .5 * Math.sin(p.a); x.fillStyle = '#ffd982'; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.3); x.fill() }
      raf = requestAnimationFrame(loop) }
    loop(); return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs) }
  }, [])
  return <canvas ref={r} className="sparkles" aria-hidden="true" />
}

function Petals() {
  const items = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ l: Math.random() * 100, d: 9 + Math.random() * 9, dl: -Math.random() * 14, s: 10 + Math.random() * 12, h: i % 3 })), [])
  return <div className="petals" aria-hidden="true">{items.map((p, i) => <span key={i} className={`petal h${p.h}`} style={{ left: p.l + '%', width: p.s, height: p.s * 1.3, animationDuration: p.d + 's', animationDelay: p.dl + 's' }} />)}</div>
}

function Intro({ open, onOpen }) {
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 500); return () => clearTimeout(t) }, [])
  return (
    <div className={`intro ${ready ? 'ready' : ''} ${open ? 'open' : ''}`} style={bgv(15)}>
      <div className="ib" /><div className="ia" /><div className="flash" />
      <div className="ic">
        <p className="te gan">శ్రీ గణేశాయ నమః</p>
        <p className="sub inv">The wedding of</p>
        <h1 className="script iname"><Letters t={W.groom} /><span className="amp2">&amp;</span><Letters t={W.bride} o={9} /></h1>
        <p className="sub loc">{W.city}</p>
        <button className="open-btn" onClick={onOpen}><span>Open Invitation</span></button>
      </div>
    </div>
  )
}

function Ev({ e }) {
  return (<>
    <p className="te gold">{e.te}</p>
    <h2 className="script ev"><Letters t={e.title} /></h2>
    <div className="rule"><i /></div>
    <p className="date sm">{e.date}</p>
    <p className="time">{e.time}</p>
    <p className="body">{e.text}</p>
    <div className="btns">
      <a className="btn" href={W.mapUrl} target="_blank" rel="noreferrer">Location</a>
      <button className="btn solid" onClick={() => addToCalendar(e)}>Add to Calendar</button>
    </div>
  </>)
}

function Count() {
  const v = useCountdown(W.weddingISO); const L = ['Days', 'Hours', 'Minutes', 'Seconds']
  return (<>
    <h2 className="title">Counting the Days</h2>
    <div className="clock">{v.map((n, i) => <div key={i} className="tick"><b key={n}>{String(n).padStart(2, '0')}</b><span>{L[i]}</span></div>)}</div>
    <p className="sub">until we say “I do”</p>
  </>)
}

function Rsvp() {
  const ev = Object.values(EVENTS)
  const [f, setF] = useState({ name: '', guests: '1', ev: ev.map(e => e.title) })
  const tog = (t) => setF(s => ({ ...s, ev: s.ev.includes(t) ? s.ev.filter(x => x !== t) : [...s.ev, t] }))
  const send = () => {
    const m = `Hello! This is ${f.name || 'a guest'}. I will attend ${f.ev.join(', ') || 'the celebrations'} with ${f.guests} guest(s) at ${W.groom} & ${W.bride}'s wedding. 🙏`
    window.open(`https://wa.me/${W.whatsapp}?text=${encodeURIComponent(m)}`, '_blank')
  }
  return (<>
    <h2 className="title">Will You Join Us?</h2>
    <div className="form">
      <input aria-label="Your name" placeholder="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
      <select aria-label="Guests" value={f.guests} onChange={e => setF({ ...f, guests: e.target.value })}>{[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>)}</select>
      <div className="chips">{ev.map(e => <button key={e.id} type="button" className={f.ev.includes(e.title) ? 'chip on' : 'chip'} onClick={() => tog(e.title)}>{e.title}</button>)}</div>
      <button className="btn solid" onClick={send}>Confirm on WhatsApp</button>
    </div>
  </>)
}

const CONTENT = {
  invoke: () => (<>
    <p className="te gold big-te">శ్రీ గణేశాయ నమః</p>
    <p className="shloka">వక్రతుండ మహాకాయ సూర్యకోటి సమప్రభ<br />నిర్విఘ్నం కురు మే దేవ సర్వకార్యేషు సర్వదా</p>
    <div className="rule"><i /></div>
    <p className="body">Beginning with the blessings of Lord Ganesha, we joyfully invite you to witness the sacred union of our children.</p>
  </>),
  bless: () => (<>
    <h2 className="title">With Divine Grace</h2>
    <p className="body">Like the lotus that rises in grace and the peacock feather that carries joy, may their love bloom gently and last forever.</p>
    <div className="rule"><i /></div>
    <p className="te gold">శుభం భవతు</p>
  </>),
  families: () => (<>
    <h2 className="title">Two Families, One Celebration</h2>
    <div className="duo">
      <div><h3 className="script nm">{W.groom}</h3><p className="small">{W.groomParents}</p></div>
      <span className="amp2">&amp;</span>
      <div><h3 className="script nm">{W.bride}</h3><p className="small">{W.brideParents}</p></div>
    </div>
    <p className="body">request the honour of your presence and blessings at their wedding celebrations.</p>
  </>),
  story: () => (<>
    <h2 className="title">How It Began</h2>
    <p className="body wide">{W.story}</p>
  </>),
  promise: () => (<>
    <h2 className="title">Seven Steps, Seven Promises</h2>
    <p className="body">Saptapadi — nourishment, strength, prosperity, happiness, family, long life and lifelong friendship. Seven steps that turn two people into one.</p>
  </>),
  count: () => <Count />,
  day: () => (<>
    <p className="te gold">వివాహ క్రమం</p>
    <h2 className="title">Wedding Day</h2>
    <ul className="tl">{DAY.map(([t, n], i) => <li key={i} style={{ '--k': i }}><b>{t}</b><span>{n}</span></li>)}</ul>
  </>),
  venue: () => (<>
    <p className="te gold">వేదిక</p>
    <h2 className="title">Venue · Anantapur</h2>
    <h3 className="vname">{W.venueName}</h3>
    <p className="body">{W.venueAddress}</p>
    <div className="mapbox"><iframe title="Venue map" loading="lazy" src="https://maps.google.com/maps?q=Anantapur%20Andhra%20Pradesh&output=embed" /></div>
    <a className="btn solid" href={W.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
  </>),
  rsvp: () => <Rsvp />,
  thanks: () => (<>
    <p className="te gold">ధన్యవాదాలు</p>
    <h2 className="script thanks"><Letters t="Thank You" /></h2>
    <div className="rule"><i /></div>
    <p className="script nm gold">{W.groom} &amp; {W.bride}</p>
    <p className="sub">We can’t wait to celebrate with you in Anantapur</p>
  </>),
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [gone, setGone] = useState(false)
  const stage = useRef()

  useEffect(() => { document.body.style.overflow = open ? '' : 'hidden' }, [open])
  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => setGone(true), 1900)
    const secs = [...document.querySelectorAll('.sec')]
    const a = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(+e.target.dataset.i)), { rootMargin: '-50% 0px -50% 0px' })
    const r = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { threshold: 0.25 })
    secs.forEach(s => { a.observe(s); r.observe(s) })
    const onScroll = () => document.documentElement.style.setProperty('--p', scrollY / (document.documentElement.scrollHeight - innerHeight))
    const onMove = (e) => { const s = stage.current; if (!s) return; s.style.setProperty('--mx', (e.clientX / innerWidth - .5) * 2); s.style.setProperty('--my', (e.clientY / innerHeight - .5) * 2) }
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('mousemove', onMove)
    return () => { clearTimeout(t); a.disconnect(); r.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('mousemove', onMove) }
  }, [open])

  return (
    <div className={open ? 'opened' : ''}>
      <div className="progress" />
      <Sparkles />
      <Petals />
      {!gone && <Intro open={open} onOpen={() => { setOpen(true); scrollTo(0, 0) }} />}

      <div className="stage" ref={stage} aria-hidden="true">
        {SCENES.map((s, i) => (
          <div key={s.id} className={`scene t${i % 4} ${s.type || s.side} ${i === active ? 'on' : ''}`} style={bgv(s.img, s.pos)}>
            <div className="sblur" />
            {s.type === 'hero' && <div className="rays" />}
            <div className="sart" />
          </div>
        ))}
      </div>

      <nav className="dots" aria-label="Sections">{SCENES.map((s, i) => <a key={s.id} href={`#${s.id}`} title={s.label} className={i === active ? 'on' : ''} />)}</nav>

      <main>
        <section className="sec hero" data-i={0} id="hero">
          <div className="h-top">
            <p className="te hte">శుభ వివాహం</p>
            <p className="sub">Together with their families</p>
            <h2 className="script hnames"><Letters t={W.groom} /><span className="hamp">&amp;</span><Letters t={W.bride} o={8} /></h2>
          </div>
          <div className="h-bot">
            <p className="date">{W.range}</p>
            <p className="sub">{W.city}</p>
            <a className="scroll" href="#invoke"><span />Scroll</a>
          </div>
        </section>
        {SCENES.slice(1).map((s, k) => {
          const i = k + 1, id = s.id
          return (
            <section key={id} id={id} data-i={i} className={`sec s${s.side}`}>
              <div className="panel">{EVENTS[id] ? <Ev e={EVENTS[id]} /> : CONTENT[id]()}</div>
            </section>
          )
        })}
      </main>
    </div>
  )
}
