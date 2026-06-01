'use client'

import { useState } from 'react'

const personas = [
  {
    name: 'Sellers',
    tagline: 'Turning reps into super reps',
    link: 'Explore Sellers solutions',
    bullets: ['Boost meetings booked by 60%', 'Save 10 hours on research'],
  },
  {
    name: 'Sales Leaders',
    tagline: 'Unleash your team\u2019s true potential',
    link: 'Explore Sales Leaders solutions',
    bullets: ['Ramp new reps in hours, not months', '3x your team\u2019s lead-to-opportunity rate'],
  },
  {
    name: 'Founders',
    tagline: 'From first sale to enterprise scale',
    link: 'Explore founders solutions',
    bullets: ['Your personal sales partner', 'Accelerate growth'],
  },
  {
    name: 'RevOps',
    tagline: 'Streamline with compound AI',
    link: 'Explore RevOps solutions',
    bullets: ['Increase productivity by 30%', 'Maximize your funnel'],
  },
  {
    name: 'Marketers',
    tagline: 'Pipeline that results in sales',
    link: 'Explore Marketers solutions',
    bullets: ['Boost conversions', 'Multiply your growth'],
  },
]

interface PersonaAccordionProps {
  personaImageSrc?: string
}

export default function PersonaAccordion({ personaImageSrc }: PersonaAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="bg-whisper-gray w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="text-[44px] leading-[1.1] tracking-[-1.32px] text-midnight-ink font-medium text-center max-w-2xl mx-auto mb-12">
          Built to power revenue heroes like you
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            {personas.map((persona, i) => (
              <div
                key={i}
                className={`rounded-xl bg-canvas-white overflow-hidden transition-all border border-midnight-ink/5 ${
                  openIndex === i ? 'shadow-[rgba(17,17,17,0.02)_0px_-6px_6px_0px,rgba(17,17,17,0.01)_0px_-23px_9px_0px]' : ''
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-base font-medium text-midnight-ink">{persona.name}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`text-muted-ash transition-transform ${openIndex === i ? 'rotate-45' : ''}`}
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
                {openIndex === i && (
                  <div className="px-5 pb-5">
                    <h4 className="text-xl font-bold text-midnight-ink mb-3">{persona.tagline}</h4>
                    <ul className="space-y-2 mb-4">
                      {persona.bullets.map((bullet, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-ash">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-deliver-green shrink-0 mt-0.5">
                            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                            <path d="M22 4L12 14.01l-3-3" />
                          </svg>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <a href="#" className="inline-flex items-center gap-1 text-sm font-medium text-intelligence-blue hover:opacity-80">
                      {persona.link}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-whisper-gray aspect-[3/4] flex items-center justify-center border border-midnight-ink/10 overflow-hidden">
            {personaImageSrc ? (
              <img src={personaImageSrc} alt="Persona illustration" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center">
                <span className="text-sm text-muted-ash">Persona illustration</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
