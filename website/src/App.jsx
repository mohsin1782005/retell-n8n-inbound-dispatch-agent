import { useDispatchCall } from './useDispatchCall.js'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import { Ticker, Services, How, Board, TalkCta, Hours, Footer, Fab, VoiceLine } from './Sections.jsx'

export default function App() {
  const { talking, note, toggle: onTalk } = useDispatchCall()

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
