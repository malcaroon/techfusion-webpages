import Navbar from './components/navbar'
import Hero from './components/hero'
import ClientLogoGrid from './components/client-logo-grid'
import TestimonialCard from './components/testimonial-card'
import DuoSection from './components/duo-section'
import PillarCards from './components/pillar-cards'
import PersonaAccordion from './components/persona-accordion'
import CustomerResults from './components/customer-results'
import BlogGrid from './components/blog-grid'
import WallOfLove from './components/wall-of-love'
import CTASection from './components/cta-section'
import Footer from './components/footer'

export default function Design3() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas-white text-midnight-ink font-labil-grotesk">
      <Navbar />
      <main>
          <Hero videoSrc='videoplayback.mp4'/>
          

        <ClientLogoGrid />

        <section className="bg-canvas-white w-full">
          <div className="mx-auto max-w-[1200px] px-6 py-12">
            <TestimonialCard
              quote="Amplemarket is like having a super assistant that doesn't sleep. The AI is top-notch, helping me find the right leads quickly and easily."
              author="Gabriella Fishkind"
              role="Head of Revenue Development"
              company="Ceros"
            />
          </div>
        </section>

        <DuoSection imageSrc='/mayang.png' />

        <section className="bg-whisper-gray w-full">
          <div className="mx-auto max-w-[1200px] px-6 py-12">
            <TestimonialCard
              quote="I wake up to a list of highly relevant signals and accounts, saving me hours on research and personalization every day. This is the future of sales!"
              author="Justus Voss"
              role="Go To Market, SMB"
              company="Deel"
            />
          </div>
        </section>

        <PillarCards />

        <section className="bg-canvas-white w-full">
          <div className="mx-auto max-w-[1200px] px-6 py-12">
            <TestimonialCard
              quote="I lead a global team of SDRs that was using 7 different tools to complete the full 'top funnel' cycle, now we're just using Amplemarket to do it all."
              author="Alexandra Giraldo"
              role="Global SDR Manager"
              company="Cabify"
            />
          </div>
        </section>

        <PersonaAccordion />
        <CustomerResults />

        <section className="bg-whisper-gray w-full">
          <div className="mx-auto max-w-[1200px] px-6 py-12">
            <TestimonialCard
              quote="We created super-tailored outreach and automated repetitive tasks, freeing the team to focus on building relationships and closing deals."
              author="Jaifar Ben Othman"
              role="Inside Sales Team Lead"
              company="Wasabi"
            />
          </div>
        </section>

        <BlogGrid />
        <WallOfLove />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
