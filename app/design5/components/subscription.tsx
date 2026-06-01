const features = [
  {
    icon: '📅',
    title: 'Simple & flexible',
    body: 'With one monthly rate and the option to pause services, Hatch offers an affordable, risk-free solution to making your content strategy sustainable.',
  },
  {
    icon: '🎨',
    title: 'Custom creative',
    body: 'We\'ll get your creative preferences and tailor the look, style, and sound of your content to perfectly match your brand.',
  },
  {
    icon: '👥',
    title: 'Full team access',
    body: 'Our platform allows any team member to contribute, streamlining the content creation process and maximizing team efficiency.',
  },
  {
    icon: '🎯',
    title: 'Dedicated Strategist',
    body: 'Get one-on-one strategy calls anytime you need feedback or guidance on your shows content, distribution, or growth strategies.',
  },
  {
    icon: '📋',
    title: 'Proven templates & playbooks',
    body: 'Use our best templates for creating, launching, and running a successful podcast and content engine so you don\'t have to start from scratch.',
  },
]

export default function Subscription() {
  return (
    <section className="w-full bg-surface-white">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-recoleta text-heading-lg md:text-display text-midnight-ink max-w-3xl">
            One subscription, everything you need
          </h2>
          <a
            href="#"
            className="mt-8 inline-flex items-center px-[28.8px] py-[9.6px] text-body font-lota-grotes-que-alt font-bold text-midnight-ink bg-mint-accent border border-deep-violet rounded-[--radius-buttons] hover:brightness-95 transition-all"
          >
            See Plans
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-canvas-creme rounded-[--radius-cards] p-[--card-padding] flex flex-col gap-4"
            >
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="font-recoleta text-[24px] text-midnight-ink leading-[1.00] tracking-[-0.028em]">
                {feature.title}
              </h3>
              <p className="text-body font-lota-grotes-que-alt text-charcoal-text leading-[1.5]">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
