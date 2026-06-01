import Navbar from './components/navbar'
import Hero from './components/hero'
import FeatureRow from './components/feature-row'
import TemplateCards from './components/template-cards'
import HowItWorks from './components/how-it-works'
import FeatureGrid from './components/feature-grid'
import CityPicker from './components/city-picker'
import CTABanner from './components/cta-banner'
import Footer from './components/footer'

export default function Design4() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1B1917]" style={{ fontFamily: 'Geist, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      <Navbar />
      <main>
        <Hero imageSrc='/screenshot-mobile.png' />

        <FeatureRow
          heading="A map maker built for creators"
          body="Bring your Substack or Instagram guides together. Share your trips, recommendations, and tours in one interactive custom map."
          linkText="See a tutorial"
        />

        <section className="bg-white w-full">
          <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20">
            <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center md:grid-flow-dense">
              <div className="rounded-2xl overflow-hidden shadow-[0_20px_25px_-5px_rgb(0_0_0_/_0.1),_0_8px_10px_-6px_rgb(0_0_0_/_0.1)]">
                <div className="aspect-[4/3] bg-gradient-to-br from-[#FAF2EC] to-[#F4E4D8] flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-2 h-12 w-12 rounded-xl bg-white/60 flex items-center justify-center">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9894A8" strokeWidth="1.5">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <span className="text-sm text-[#9894A8]">Event map</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="text-[32px] md:text-[36px] leading-[1.1] tracking-[-0.02em] text-[#1B1917] font-bold">
                  Share events &amp; places.
                </h2>
                <p className="mt-4 text-base text-[#9894A8] leading-relaxed max-w-lg">
                  Connect your community with places, events and people around them through an interactive
                  custom map and guide that helps people know exactly where to go.
                </p>
                <a
                  href="#"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#3F83DB] hover:text-[#2B3EA7] transition-colors"
                >
                  Learn more about event maps
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        <TemplateCards />
        <HowItWorks />
        <FeatureGrid />
        <CityPicker />
        <CTABanner />
      </main>
      <Footer />
    </div>
  )
}
