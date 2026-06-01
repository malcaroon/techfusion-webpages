import AnnouncementBanner from './components/announcement-banner'
import Navbar from './components/navbar'
import Hero from './components/hero'
import LogoBar from './components/logo-bar'
import TabSection from './components/tab-section'
import FeatureRow from './components/feature-row'
import ContentGrid from './components/content-grid'
import SupportSection from './components/support-section'
import Footer from './components/footer'

export default function Design1() {
  return (
    <div className="flex min-h-screen flex-col bg-warm-cream text-near-black font-otsono">
      <AnnouncementBanner />
      <Navbar />
      <main>
        <Hero />
        <LogoBar />

        <TabSection />

        <section className="bg-parchment-card w-full">
          <div className="mx-auto max-w-[1200px] px-6 py-20 space-y-24">
            <FeatureRow
              heading="Real-time visibility & actionable insights"
              body="See every trip, card, and invoice in one place. Get real-time visibility across travel and spend with dashboards that surface the insights that matter most."
              linkText="Learn more"
              limeCard
            />
            <FeatureRow
              reversed
              heading="Flexible policies and approvals"
              body="Speed up sign-offs and stay on budget with adaptable workflows. Policies are preset so approvals can be automated, keeping compliance at an average of 95%."
              linkText="Learn more"
            />
            <FeatureRow
              heading="Role-based permissions & controls"
              body="Set custom roles and permissions for precise control across every trip, card, and invoice. Ensuring the right people can book, spend, and approve."
              linkText="Learn more"
            />
          </div>
        </section>

        <section className="bg-warm-cream w-full">
          <div className="mx-auto max-w-[1200px] px-6 py-20 space-y-24">
            <FeatureRow
              reversed
              heading="Seamless integrations"
              body="Seamlessly connect and integrate with all your favorite HR, finance, security, and workplace apps for even simpler and smarter work travel and spend."
              linkText="Learn more"
              imageAspect="aspect-[4/3]"
            />
            <FeatureRow
              heading="Policy-powered Perk Cards"
              body="Empower teams to spend responsibly. Issue physical, virtual, or lodge cards with built-in policy controls that automatically enforce spend limits."
              linkText="Learn more"
              imageAspect="aspect-[4/3]"
            />
          </div>
        </section>

        <div className="bg-electric-lime w-full">
          <div className="mx-auto max-w-[1200px] px-6 py-12 text-center">
            <p className="text-base text-near-black">
              Located in North America? Check out our latest expense management integrations.
            </p>
            <a href="#" className="mt-4 inline-flex items-center gap-2 text-base text-near-black border border-near-black rounded-[26px] px-5 py-3.5 hover:opacity-70 transition-opacity">
              Explore Spend in North America
            </a>
          </div>
        </div>

        <ContentGrid />
        <SupportSection />

        <section className="bg-near-black w-full">
          <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
            <h2 className="text-heading leading-[1.1] font-medium text-pure-white">
              Ready to get started?
            </h2>
            <p className="mt-4 text-subheading leading-[1.4] text-graphite max-w-xl mx-auto">
              Join thousands of companies using Perk to simplify travel and spend.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center px-6 py-4 text-base font-medium text-near-black bg-electric-lime border border-near-black rounded-[26px] hover:brightness-95 transition-all"
              >
                Book a demo
              </a>
              <a
                href="#"
                className="inline-flex items-center px-6 py-4 text-base text-pure-white bg-transparent border border-pure-white rounded-[26px] hover:bg-pure-white/10 transition-colors"
              >
                Get started
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
