import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import { Ticker, Services, How, Board, TalkCta, Hours, Footer, Fab, VoiceLine } from './Sections.jsx'

export default function App() {
  const [talking, setTalking] = useState(false)
  const [note, setNote] = useState('')
  const timer = useRef(null)

  // Placeholder interaction: the real Retell web call plugs in here in the next build step.
  const onTalk = useCallback(() => {
    if (window.DispatchVoice && window.DispatchVoice.ready) {
      window.DispatchVoice.toggle()
      return
    }
    clearTimeout(timer.current)
    setTalking(true)
    setNote('Animation preview. The live voice agent connects in the next build step.')
    timer.current = setTimeout(() => { setTalking(false); setNote('') }, 5000)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <>
      <Header onTalk={onTalk} talking={talking} />
      <main>
        <Hero talking={talking} onTalk={onTalk} note={note} />
        <Ticker />
        <Services />
        <VoiceLine />
        <How />
        <Board />
        <TalkCta talking={talking} onTalk={onTalk} note={note} />
        <Hours />
      </main>
      <Footer />
      <Fab onTalk={onTalk} talking={talking} />
    </>
  )
}
