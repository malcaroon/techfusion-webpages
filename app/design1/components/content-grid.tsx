import TestimonialCard from './testimonial-card'

const resources = [
  { type: 'Template', title: 'The definitive business trip itinerary', link: 'Download' },
  { type: 'How to', title: 'Book a work trip — quick tour', link: 'Watch' },
  { type: 'Blog', title: '20+ tips for stress-free work travel', link: 'Read more' },
  { type: 'Report', title: 'Business travel and wellness survey results', link: 'Read more' },
  { type: 'Blog', title: 'How to adapt to unexpected travel disruptions', link: 'Read more' },
  { type: 'Guide', title: 'A beginner\'s guide to business travel', link: 'Download' },
]

export default function ContentGrid() {
  return (
    <section className="bg-parchment-card w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="text-heading leading-[1.1] font-medium text-near-black text-center mb-12">
          Getting the job done with Perk
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.slice(0, 3).map((item, i) => (
            <div key={i} className="rounded-[26px] bg-pure-white p-6 border border-stone/30 flex flex-col">
              <span className="text-[13px] font-medium text-graphite mb-3">{item.type}</span>
              <h3 className="text-[20px] leading-[1.3] font-medium text-near-black flex-1">
                {item.title}
              </h3>
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 text-sm text-near-black border border-near-black rounded-[26px] px-4 py-2.5 self-start hover:opacity-70 transition-opacity"
              >
                {item.link}
              </a>
            </div>
          ))}

          <TestimonialCard
            quote="People book their own travel without involving us. It gives us a lot of time back."
            author="Marta Kutt"
            role="Events & Travel Manager"
            linkText="Watch"
          />

          {resources.slice(3, 5).map((item, i) => (
            <div key={i} className="rounded-[26px] bg-pure-white p-6 border border-stone/30 flex flex-col">
              <span className="text-[13px] font-medium text-graphite mb-3">{item.type}</span>
              <h3 className="text-[20px] leading-[1.3] font-medium text-near-black flex-1">
                {item.title}
              </h3>
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 text-sm text-near-black border border-near-black rounded-[26px] px-4 py-2.5 self-start hover:opacity-70 transition-opacity"
              >
                {item.link}
              </a>
            </div>
          ))}

          <div className="rounded-[26px] bg-pure-white p-6 border border-stone/30 flex flex-col">
            <div className="h-5 w-20 rounded-[4px] bg-stone/30 mb-4" />
            <p className="text-base leading-[1.5] text-near-black flex-1">
              &ldquo;Previously, the process was unsustainable, but now it&apos;s much faster with automatic bookings...&rdquo;
            </p>
            <div className="mt-6 pt-6 border-t border-stone/20">
              <p className="text-sm font-medium text-near-black">Eva Jurado Homs</p>
              <p className="text-sm text-graphite">Corporate Travel Manager</p>
            </div>
            <a
              href="#"
              className="mt-4 inline-flex items-center gap-2 text-sm text-near-black border border-near-black rounded-[26px] px-4 py-2.5 self-start hover:opacity-70 transition-opacity"
            >
              Read more
            </a>
          </div>

          {resources.slice(5).map((item, i) => (
            <div key={i} className="rounded-[26px] bg-pure-white p-6 border border-stone/30 flex flex-col">
              <span className="text-[13px] font-medium text-graphite mb-3">{item.type}</span>
              <h3 className="text-[20px] leading-[1.3] font-medium text-near-black flex-1">
                {item.title}
              </h3>
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 text-sm text-near-black border border-near-black rounded-[26px] px-4 py-2.5 self-start hover:opacity-70 transition-opacity"
              >
                {item.link}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
