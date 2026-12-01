import { AboutDesktop } from './components/AboutDesktop'
import { MainArea } from './components/MainArea'

function App() {
  return (
    <main className="min-h-screen md:grid grid-cols-[280px_minmax(0,1fr)] bg-page-bg">
      <AboutDesktop />
      <MainArea />
    </main>
  )
}

export default App
