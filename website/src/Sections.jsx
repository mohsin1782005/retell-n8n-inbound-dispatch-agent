import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Wave, { Logo } from './Wave.jsx'
import { Orb } from './Hero.jsx'
import HoverText from './HoverText.jsx'

export function Reveal({ children, delay = 0, y = 28, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function VoiceLine({ dark = false }) {
  return (
    <div className={`vline ${dark ? 'dark' : ''}`} aria-hidden="true">
      <Wave bars={64} h={34} className="spread" />
    </div>
  )
}

const TICKER = ['Answers every call', 'Emergencies alert the on-call team', 'Books the slot while you talk', 'Summary in your inbox', 'Open on Sundays and holidays', 'Never puts you on hold']
export function Ticker() {
  const items = [...TICKER, ...TICKER]
  return (
    <div className="ticker" aria-hidden="true">
      <div className="track">
        {items.map((t, i) => (
          <span key={i}><Wave bars={3} h={14} />{t}</span>
        ))}
      </div>
    </div>
  )
}

const Icon = ({ d, extra }) => (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
    {extra}
  </svg>
)

const SERVICES = [
  {
    t: 'Emergency plumbing',
    p: 'Burst pipes, leaks, blocked drains and flooding. An engineer is on call every hour of the year.',
    tag: '24 hours',
    cls: 'big hot',
    icon: <Icon d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  },
  {
    t: 'Boilers and heating',
    p: 'Repairs, servicing and replacement, plus radiators and underfloor heating.',
    tag: 'Same-day repairs',
    cls: 'warm',
    icon: <Icon d="M12 3c1 3.2 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.3 1.3 1 2.2 2 2.2 0-3.2-1-5 1-8z" />,
  },
  {
    t: 'Air conditioning',
    p: 'Installation, servicing and fault finding for split and ducted systems.',
    tag: 'Booked slots',
    cls: 'cool',
    icon: <Icon d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />,
  },
  {
    t: 'Water heaters and pipework',
    p: 'Cylinders, tanks, re-piping, bathrooms and kitchens, all tested before we leave.',
    tag: 'Booked slots',
    cls: 'cool wide',
    icon: <Icon d="M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.6 2.6-2.4-.6-.6-2.4z" />,
  },
]

export function Services() {
  return (
    <section className="sec services" id="services">
      <div className="wrap">
        <Reveal><p className="tagline">Four trades. One number.</p></Reveal>
        <Reveal delay={0.05}><h2><HoverText>Tell the dispatcher what is wrong. We send the right engineer.</HoverText></h2></Reveal>
        <div className="bento">
          {SERVICES.map((s, i) => (
            <Reveal key={s.t} delay={0.08 * i} className={`bcard ${s.cls}`}>
              <motion.div className="bcard-in" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
                <div className="ico">{s.icon}</div>
                <h3><HoverText>{s.t}</HoverText></h3>
                <p>{s.p}</p>
                {(s.cls.includes('big') || s.cls.includes('wide')) && (
                  <div className="bigwave"><Wave bars={s.cls.includes('wide') ? 64 : 30} h={s.cls.includes('wide') ? 40 : 110} className="spread" /></div>
                )}
                <div className="btag"><Wave bars={3} h={12} />{s.tag}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const stepVar = { hidden: { opacity: 0, x: -18 }, show: (i) => ({ opacity: 1, x: 0, transition: { delay: 0.25 + i * 0.18, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }) }

function Lane({ kind, title, badge, steps }) {
  return (
    <motion.div className={`lane ${kind}`} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -15% 0px' }}>
      <div className="lane-head"><h3><HoverText>{title}</HoverText></h3><span className={`chip ${kind === 'em' ? 'em' : 'ok'}`}>{badge}</span></div>
      <ol>
        {steps.map((s, i) => (
          <motion.li key={i} custom={i} variants={stepVar} whileHover={{ x: 8, transition: { type: 'spring', stiffness: 350, damping: 20 } }}>
            <span className="dot" />
            <span>{s}</span>
          </motion.li>
        ))}
      </ol>
    </motion.div>
  )
}

export function How() {
  return (
    <section className="sec how" id="how">
      <div className="wrap">
        <Reveal><p className="tagline">One call, two routes</p></Reveal>
        <Reveal delay={0.05}><h2><HoverText>The dispatcher listens first, then sends the call where it needs to go.</HoverText></h2></Reveal>

        <Reveal delay={0.1} className="incoming">
          <div className="inc-node"><Wave bars={7} h={26} /> Incoming call</div>
          <motion.div className="inc-line" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.3 }} />
        </Reveal>

        <div className="lanes">
          <Lane kind="em" title="Emergency" badge="On-call alerted" steps={['Takes your name, address, callback number and what is happening.', 'Alerts the on-call technician straight away.', 'A technician calls you back within fifteen minutes.']} />
          <Lane kind="rt" title="Routine request" badge="Booked in the call" steps={['Takes your details and the issue.', 'Offers the next free slots and books the one you choose.', 'Emails you a summary. The team sees it on the board.']} />
        </div>

        <Reveal delay={0.1}>
          <p className="after"><b>Outside opening hours?</b> The line still answers. Emergencies alert the on-call technician, and routine requests are booked for the next working day. Wrong number? It says so politely and ends the call.</p>
        </Reveal>
      </div>
    </section>
  )
}

const FEED = [
  ['09:12', 'Priya Nair', '14 Alder Court', 'Water through kitchen ceiling', 'em', 'Emergency', 'ok', 'Tech alerted', '0:48'],
  ['09:48', 'Tom Hallett', '3 Whitby Row', 'Annual boiler service', 'rt', 'Routine', 'ok', 'Booked Thu 10:00', '1:32'],
  ['11:05', 'Amelia Cross', '52 Linden Road', 'No heating, elderly resident', 'em', 'Emergency', 'msg', 'Callback pending', '0:51'],
  ['13:30', 'Daniel Osei', '9 Mill Lane', 'Air conditioning not cooling', 'rt', 'Routine', 'ok', 'Booked Fri 14:00', '1:44'],
  ['14:02', 'Grace Whitlock', '27 Harbour Street', 'Dripping tap in bathroom', 'rt', 'Routine', 'ok', 'Booked Mon 09:00', '1:18'],
  ['15:41', 'Marcus Webb', '6 Orchard Close', 'Pipe burst under sink', 'em', 'Emergency', 'ok', 'Tech alerted', '0:39'],
  ['16:20', 'Hannah Pryce', '81 Fenwick Road', 'Water heater replacement quote', 'rt', 'Routine', 'ok', 'Booked Wed 11:30', '2:05'],
  ['17:55', 'Samir Patel', '4 Kestrel Way', 'Radiator leaking, ground floor', 'em', 'Emergency', 'ok', 'Tech alerted', '0:44'],
]

const WHEN = ['Just now', '4 min ago', '11 min ago', '26 min ago']

export function Board() {
  const [start, setStart] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setStart((s) => (s + 1) % FEED.length), 3600)
    return () => clearInterval(t)
  }, [])
  const rows = [0, 1, 2, 3].map((k) => ({ r: FEED[((start + 3 - k) % FEED.length + FEED.length) % FEED.length], id: start + 3 - k, k }))

  return (
    <section className="sec board" id="board">
      <div className="blob b3" />
      <div className="wrap">
        <Reveal><p className="tagline light"><span className="live-dot">Live board</span></p></Reveal>
        <Reveal delay={0.05}><h2><HoverText>Every call is logged the moment it ends.</HoverText></h2></Reveal>
        <Reveal delay={0.1}><p className="sub">Details land here and in the team inbox. Nobody writes anything down by hand.</p></Reveal>

        <Reveal delay={0.15} className="tbl">
          <div className="trow thead"><span>When</span><span>Caller</span><span>Issue</span><span>Urgency</span><span>Outcome</span><span>Call</span></div>
          <AnimatePresence initial={false} mode="popLayout">
            {rows.map(({ r, id, k }) => (
              <motion.div
                key={id}
                layout
                className="trow"
                initial={{ opacity: 0, y: -28, backgroundColor: 'rgba(34,211,238,.18)' }}
                animate={{ opacity: 1, y: 0, backgroundColor: 'rgba(34,211,238,0)' }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={{ type: 'spring', stiffness: 320, damping: 34, backgroundColor: { duration: 1.6 } }}
              >
                <span className="when">{WHEN[k]}</span>
                <span>{r[1]}<small>{r[2]}</small></span>
                <span>{r[3]}</span>
                <span><span className={`chip ${r[4] === 'em' ? 'em' : 'ok'}`}>{r[5]}</span></span>
                <span><span className={`chip ${r[6]}`}>{r[7]}</span></span>
                <span className="dur"><Wave bars={5} h={14} />{r[8]}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </Reveal>
        <p className="foot">Sample data. The live board reads from the same log the dispatcher writes to.</p>
      </div>
    </section>
  )
}

export function TalkCta({ talking, onTalk, note }) {
  return (
    <section className="sec cta-sec" id="talk">
      <div className="blob b4" />
      <div className="wrap cta-in">
        <Reveal className="cta-copy">
          <p className="tagline light">Try it yourself</p>
          <h2><HoverText>Say you have a leaking tap. Hear what happens next.</HoverText></h2>
          <p className="sub">No forms, no hold music. Speak to the dispatcher and see how a call is handled.</p>
          <button className="btn primary" onClick={onTalk} type="button"><Wave bars={4} h={18} /> {talking ? 'Listening…' : 'Talk to dispatch'}</button>
          <p className="note" aria-live="polite">{note || 'Free. Needs microphone access.'}</p>
        </Reveal>
        <Reveal delay={0.15} y={50}>
          <div className="float"><Orb talking={talking} onTalk={onTalk} size={300} /></div>
        </Reveal>
      </div>
    </section>
  )
}

export function Hours() {
  const items = [
    ['Emergency line', 'Open 24 hours, every day of the year, including holidays.'],
    ['Booked work', 'Monday to Saturday, 7:00 to 19:00. Evening slots on request.'],
    ['Where we work', 'Northgate and the surrounding districts, about 25 minutes from our depot.'],
  ]
  return (
    <section className="sec hours" id="hours">
      <div className="wrap">
        <Reveal><h2><HoverText>Good to know</HoverText></h2></Reveal>
        <div className="facts">
          {items.map(([h, p], i) => (
            <Reveal key={h} delay={0.1 * i} className="fact">
              <Wave bars={3} h={14} />
              <h3><HoverText>{h}</HoverText></h3>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot-bar">
      <VoiceLine dark />
      <div className="wrap foot-in">
        <span className="foot-brand"><Logo size={30} /> Marlowe &amp; Vane</span>
        <span className="foot-r"><Wave bars={4} h={14} /> Emergency dispatch open 24/7</span>
      </div>
    </footer>
  )
}

export function Fab({ onTalk, talking }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 640)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className={`fab ${talking ? 'live' : ''}`}
          onClick={onTalk}
          type="button"
          initial={{ opacity: 0, scale: 0.6, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 30 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          aria-label="Talk to dispatch"
        >
          <span className="fab-ring" />
          <Wave bars={5} h={22} />
          <span className="fab-t">{talking ? 'Listening…' : 'Talk to dispatch'}</span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
