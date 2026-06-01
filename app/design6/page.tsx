import Navbar from './components/navbar'
import Hero from './components/hero'
import LogoBar from './components/logo-bar'
import Features from './components/features'
import HowItWorks from './components/how-it-works'
import Integrations from './components/integrations'
import About from './components/about'
import Testimonials from './components/testimonials'
import Blog from './components/blog'
import CTAFooter from './components/cta-footer'

export default function Design6() {
  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ fontFamily: 'system-ui, sans-serif' }}
    >
      <Navbar />
      <main>
        <Hero />
        <LogoBar />
        <Features />
        <HowItWorks />
        <Integrations />
        <About />
        <Testimonials />
        <Blog />
        <CTAFooter />
      </main>
    </div>
  )
}
