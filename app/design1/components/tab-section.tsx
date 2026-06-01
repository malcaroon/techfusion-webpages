'use client'

import { useState } from 'react'
import FeatureCard from './feature-card'

const tabs = ['Automate', 'Control', 'Support']

const tabContent: Record<string, Array<{ heading: string; body: string }>> = {
  Automate: [
    { heading: 'Seamlessly book and manage trips', body: 'Forget multiple tabs. Book every part of a work trip and see all the details in one helpful itinerary.' },
    { heading: 'Make trip changes in seconds', body: 'Rebook or cancel flights and hotels in just a few taps. No need to contact customer support.' },
    { heading: 'Submit and approve expenses automatically', body: 'AI automatically captures and categorizes expenses, spots discrepancies, and flags policy breaches.' },
  ],
  Control: [
    { heading: 'Real-time visibility & insights', body: 'See every trip, card, and invoice in one place with dashboards that surface what matters most.' },
    { heading: 'Flexible policies and approvals', body: 'Speed up sign-offs and stay on budget with adaptable workflows that keep compliance at 95%.' },
    { heading: 'Role-based permissions & controls', body: 'Set custom roles and permissions for precise control across every trip, card, and invoice.' },
  ],
  Support: [
    { heading: '24/7 support', body: 'Our support team works around the clock. Local-language experts help your travelers whenever they need it.' },
    { heading: 'Flexible travel protection', body: 'Cancel or change any trip with ease and recover at least 80% of your spend.' },
    { heading: 'Travel alerts & duty of care', body: 'Stay informed with real-time travel alerts and ensure duty of care across your entire organization.' },
  ],
}

export default function TabSection() {
  const [activeTab, setActiveTab] = useState('Automate')

  return (
    <section className="bg-pure-white w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-heading leading-[1.1] font-medium text-near-black">
            Wave goodbye to the work behind the work
          </h2>
          <p className="mt-4 text-subheading leading-[1.4] text-graphite max-w-2xl">
            From booking to reconciliation, Perk keeps everything moving—no chasing, no checking, no wasted time.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-[26px] bg-stone p-1 gap-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-[26px] text-sm font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-near-black text-pure-white'
                    : 'text-near-black hover:bg-near-black/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {tabContent[activeTab].map((item, i) => (
            <FeatureCard
              key={i}
              variant="white"
              heading={item.heading}
              body={item.body}
              linkText="Learn more"
              linkHref="#"
              illustration={
                <div className="aspect-[4/3] rounded-[26px] bg-stone/20 flex items-center justify-center border border-stone/30">
                  <div className="h-8 w-8 rounded-lg bg-stone/40" />
                </div>
              }
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-base text-near-black border border-near-black rounded-[26px] px-5 py-3.5 hover:opacity-70 transition-opacity"
          >
            Show all features
          </a>
        </div>
      </div>
    </section>
  )
}
