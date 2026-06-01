import Navbar from './components/navbar'
import Hero from './components/hero'
import HowItWorks from './components/how-it-works'
import SocialProof from './components/social-proof'
import ProblemSolution from './components/problem-solution'
import Services from './components/services'
import Subscription from './components/subscription'
import Benefits from './components/benefits'
import Testimonials from './components/testimonials'
import CTAFooter from './components/cta-footer'

export default function Design5() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas-creme font-lota-grotes-que-alt">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <SocialProof />
        <ProblemSolution />
        <Services />
        <Subscription />
        <Benefits />
        <Testimonials />
        <CTAFooter />
      </main>
    </div>
  )
}
