import { Analytics } from '@vercel/analytics/react'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import {
  About,
  Contact,
  EmotionalCallout,
  FAQ,
  Hero,
  Portfolio,
  ProcessAndDifferentials,
  Services,
} from './components/sections'
import { useScrollReveal } from './hooks/useScrollReveal'
import './App.css'

export function App() {
  useScrollReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <ProcessAndDifferentials />
        <EmotionalCallout />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  )
}

export default App
