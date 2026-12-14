import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import Wave from './Wave.jsx'

const WORDS = ['Home', 'comfort', 'that', 'never', 'goes', 'to', 'voicemail.']

const SCENARIOS = {
  emergency: {
    label: 'Emergency',
    lines: [
      ['c', 'Water is coming through my kitchen ceiling.'],
      ['d', "I'm sorry, let's get someone to you now. Name and address?"],
      ['c', 'Priya Nair, 14 Alder Court.'],
      ['d', "This is an emergency. I'm alerting our on-call technician now. They will call you back within fifteen minutes."],
    ],
    urgency: 'Emergency',
    result: 'On-call technician alerted',
    kind: 'em',
    foot: 'The call is flagged urgent and appears on the board.',
  },
  routine: {
    label: 'Routine',
    lines: [
      ['c', 'My boiler needs its annual service.'],
      ['d', 'Happy to help. Can I take your name and address?'],
      ['c', 'Tom Hallett, 3 Whitby Row.'],
      ['d', 'I have Thursday at 10:00 or Friday at 14:00.'],
      ['c', 'Thursday works.'],
    ],
    urgency: 'Routine',
    result: 'Booked Thu 10:00',
    kind: 'ok',
    foot: 'A summary is emailed and the call appears on the board.',
  },
}

function CallDemo() {
  const [key, setKey] = useState('emergency')
  const [n, setN] = useState(0)
  const sc = SCENARIOS[key]
  const done = n >= sc.lines.length

  useEffect(() => {
    setN(0)
  }, [key])

  useEffect(() => {
    if (n < sc.lines.length) {
      const t = setTimeout(() => setN(n + 1), n === 0 ? 900 : 1600)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setKey(key === 'emergency' ? 'routine' : 'emergency'), 5200)
    return () => clearTimeout(t)
  }, [n, key, sc.lines.length])

  return (
    <div className="call">
      <div className="call-top">
        <span className="live-dot">Dispatch line</span>
        <div className="seg" role="tablist" aria-label="Example call type">
          {Object.entries(SCENARIOS).map(([k, v]) => (
            <button key={k} role="tab" aria-selected={key === k} className={key === k ? 'on' : ''} onClick={() => setKey(k)} type="button">
              {key === k && <motion.span layoutId="segpill" className="segpill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span>{v.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="msgs">
        <AnimatePresence mode="popLayout">
          {sc.lines.slice(0, n).map(([who, text], i) => (
            <motion.div
              key={key + i}
              layout
              className={`msg ${who === 'd' ? 'ai' : 'me'}`}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            >
              {who === 'd' && <Wave bars={4} h={12} />}
              <span>{text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        {!done && (
          <div className="typing" aria-hidden="true">
            <i /><i /><i />
          </div>
        )}
      </div>

      <div className="result-slot">
        <AnimatePresence>
          {done && (
            <motion.div className="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div>
                <span className={`chip ${sc.kind}`}>{sc.urgency}</span>
                <span className="chip res">{sc.result}</span>
              </div>
              <small>{sc.foot}</small>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export function Orb({ talking, onTalk, size = 280 }) {
  return (
    <button className={`orb ${talking ? 'talking' : ''}`} style={{ '--sz': `${size}px` }} onClick={onTalk} type="button" aria-label={talking ? 'Listening' : 'Talk to dispatch'}>
      <span className="ring" /><span className="ring" /><span className="ring" />
      <span className="core" />
      <Wave bars={11} h={size * 0.26} className="white big" />
      <span className="orb-label">{talking ? 'Listening…' : 'Tap to talk'}</span>
    </button>
  )
}

// The orb shrinks on short screens so the whole hero fits in one view.
function useOrbSize() {
  const calc = () => (window.innerWidth < 1000 ? 260 : Math.round(Math.min(280, Math.max(180, window.innerHeight * 0.26))))
  const [size, setSize] = useState(calc)
  useEffect(() => {
    const f = () => setSize(calc())
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  return size
}

export default function Hero({ talking, onTalk, note }) {
  const orbSize = useOrbSize()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 90])
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <section className="hero" id="top">
      <div className="blob b1" /><div className="blob b2" /><div className="grid-bg" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Wave bars={4} h={14} /> Dispatch line open 24/7
          </motion.p>

          <h1 aria-label="Home comfort that never goes to voicemail.">
            {WORDS.map((w, i) => (
              <span className="wmask" key={i} aria-hidden="true">
                <motion.span
                  className={i >= 3 ? 'grad' : ''}
                  initial={{ y: '110%', rotate: 3 }}
                  animate={{ y: 0, rotate: 0 }}
                  whileHover={{ y: -9, rotate: -2.5, transition: { type: 'spring', stiffness: 420, damping: 13 } }}
                  transition={{ delay: 0.25 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.7 }}>
            Plumbing, heating and cooling, backed by a dispatcher that answers every call. Emergencies alert the on-call technician at once. Everything else gets booked on the spot.
          </motion.p>

          <motion.div className="cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.7 }}>
            <button className="btn primary" onClick={onTalk} type="button">
              <Wave bars={4} h={18} /> {talking ? 'Listening…' : 'Talk to dispatch'}
            </button>
            <a className="btn ghost" href="#board">See the live board</a>
          </motion.div>
          <p className="note" aria-live="polite">{note || 'Free. Speak to our dispatcher right now.'}</p>
        </div>

        <motion.div className="hero-viz" style={reduce ? undefined : { y }}>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
            <div className="float"><Orb talking={talking} onTalk={onTalk} size={orbSize} /></div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <CallDemo />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
