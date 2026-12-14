import { About } from './components/About'
import { AboutMobile } from './components/AboutMobile'
import { MainArea } from './components/MainArea'

function App() {
  return (
    <main className="flex min-h-dvh flex-col gap-4 bg-page-bg p-4 md:h-dvh md:grid md:grid-cols-[280px_minmax(0,1fr)] md:gap-0 md:overflow-hidden md:py-0 md:pl-8 md:pr-0">
      <AboutMobile />
      <About />
      <MainArea />
    </main>
  )
}

export default App
