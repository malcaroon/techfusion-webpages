const testimonials = [
  {
    quote: 'Hatch is a great resource to quickly put together a killer show. On top of the execution, they\'re a helpful brainstorm partner.',
    name: 'Kyle Harrison',
    role: 'General Partner, Contrary Capital',
  },
  {
    quote: 'Hatch has the highest ROI out of any channel, agency, or vendor we currently use. They have been my biggest secret weapon over the last two years.',
    name: 'Dave Gerhardt',
    role: 'Founder, Exit Five',
  },
  {
    quote: 'Before Hatch, I was running the whole production process for our podcast myself. Using Hatch has saved me a ton of time.',
    name: 'Brook Perry',
    role: 'Head of Marketing, DX',
  },
  {
    quote: 'The videos they\'ve created for us have been viewed thousands of times, which helps us achieve our goals.',
    name: 'Rachel Lynch',
    role: 'Marketing Manager, Bain & Company',
  },
  {
    quote: 'Working with the team at Hatch has been an absolute pleasure. They have made our podcast production efficient.',
    name: 'Kamela Nizio',
    role: 'Content Marketing Manager, Fellow.app',
  },
  {
    quote: 'Hatch is one of a few organizations I truly enjoy working with. Working with them has removed any stress I had about our podcast.',
    name: 'Sam Kuehnle',
    role: 'VP of Marketing, Loxo',
  },
]

export default function Testimonials() {
  return (
    <section className="w-full bg-surface-white">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <h2 className="font-recoleta text-heading-lg md:text-display text-midnight-ink text-center mb-16 max-w-4xl mx-auto">
          B2B marketing teams love Hatch
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-canvas-creme rounded-[--radius-cards] p-[--card-padding] flex flex-col gap-4"
            >
              <p className="text-body font-lota-grotes-que-alt text-charcoal-text leading-[1.5] flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-border-ash">
                <div className="w-10 h-10 rounded-full bg-sky-blue/30 flex items-center justify-center text-sm font-lota-grotes-que-alt font-bold text-midnight-ink">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-body-sm font-lota-grotes-que-alt font-bold text-midnight-ink">{t.name}</p>
                  <p className="text-body-sm font-lota-grotes-que-alt text-charcoal-text">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
