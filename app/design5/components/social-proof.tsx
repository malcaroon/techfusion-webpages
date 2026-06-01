const creators = [
  { name: 'Dave Gerhardt', role: 'Exit Five CEO & Founder' },
  { name: 'Chris Walker', role: 'CEO @ Passetto & Chairman @ Refine Labs' },
  { name: 'John Bonini', role: 'Founder of Content Brands' },
]

const logos = Array.from({ length: 20 }, (_, i) => `Logo ${i + 1}`)

export default function SocialProof() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <h2 className="font-recoleta text-heading md:text-heading-lg text-midnight-ink text-center mb-12">
          Used by leading B2B creators
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {creators.map((creator) => (
            <div
              key={creator.name}
              className="bg-surface-white rounded-[--radius-cards] p-[--card-padding] flex flex-col items-center text-center gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-sky-blue/30 flex items-center justify-center text-2xl">
                {creator.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-lota-grotes-que-alt font-bold text-midnight-ink">{creator.name}</p>
                <p className="text-body-sm font-lota-grotes-que-alt text-charcoal-text mt-1">{creator.role}</p>
              </div>
              <div className="w-full h-16 rounded-lg bg-sunset-orange/20 flex items-center justify-center text-body-sm text-charcoal-text">
                Show Cover Art
              </div>
            </div>
          ))}
        </div>

        <h3 className="font-recoleta text-subheading md:text-heading text-midnight-ink text-center mb-10">
          And top marketing teams.
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {logos.map((logo) => (
            <div
              key={logo}
              className="bg-surface-white rounded-[--radius-cards] h-16 flex items-center justify-center px-4"
            >
              <span className="text-body-sm font-lota-grotes-que-alt text-charcoal-text truncate">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
