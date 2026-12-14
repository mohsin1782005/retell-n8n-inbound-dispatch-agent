import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Wave, { Logo } from './Wave.jsx'
import { Letters } from './HoverText.jsx'

const LINKS = [
  ['services', 'Services'],
  ['how', 'How it works'],
  ['board', 'Live board'],
  ['hours', 'Hours'],
]

export default function Header({ onTalk, talking }) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > last && y > 420 && !open)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <motion.header
      className={`hdr ${scrolled ? 'is-scrolled' : ''}`}
      animate={{ y: hidden ? '-110%' : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="wrap hdr-in">
        <a className="brand" href="#top" aria-label="Marlowe and Vane, home">
          <motion.span whileHover={{ rotate: -8, scale: 1.06 }} transition={{ type: 'spring', stiffness: 300 }}>
            <Logo size={scrolled ? 34 : 40} />
          </motion.span>
          <span className="brand-text">
            <b><Letters text="Marlowe & Vane" /></b>
            <small>Plumbing · Heating · Cooling</small>
          </span>
        </a>

        <nav className="nav" aria-label="Main">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>
              {active === id && <motion.span layoutId="navpill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="hdr-right">
          <button className={`talk-mini ${talking ? 'live' : ''}`} onClick={onTalk} type="button">
            <Wave bars={4} h={16} />
            <span>{talking ? 'Listening' : 'Talk to dispatch'}</span>
          </button>
          <button className={`burger ${open ? 'x' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} type="button">
            <i /><i />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mnav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {LINKS.map(([id, label], i) => (
              <motion.a key={id} href={`#${id}`} onClick={() => setOpen(false)} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i }}>
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
