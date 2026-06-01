const services = [
  {
    title: 'Video Clips',
    body: 'We\'ll create custom, short-form video clips formatted for any social platform so you can share them wherever your audience hangs out.',
    color: 'bg-mint-accent',
  },
  {
    title: 'A full video episode',
    body: 'We\'ll produce the full-length video episode for your website and YouTube, with custom intros and outros.',
    color: 'bg-sky-blue',
  },
  {
    title: 'A full audio episode',
    body: 'We\'ll edit, mix, and master it, and add your intros, outros, ads, and music.',
    color: 'bg-orchid-pink',
  },
  {
    title: 'Written assets',
    body: 'As a bonus, we\'ll provide AI-enhanced written assets from each episode to help you save time in creating show notes, written social content, blog articles, email newsletters, and more.',
    color: 'bg-sunset-orange',
  },
]

export default function Services() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <h2 className="font-recoleta text-heading-lg md:text-display text-midnight-ink mb-4 max-w-3xl">
          Get more out of every recording
        </h2>
        <p className="text-body md:text-subheading font-lota-grotes-que-alt text-charcoal-text mb-12 max-w-2xl">
          Send us your raw recordings and we&apos;ll send you&hellip;
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-surface-white rounded-[--radius-cards] p-[--card-padding] flex flex-col gap-4"
            >
              <div className={`w-10 h-10 rounded-lg ${service.color}/40 flex items-center justify-center`}>
                <div className={`w-5 h-5 rounded ${service.color}`} />
              </div>
              <h3 className="font-recoleta text-[24px] text-midnight-ink leading-[1.00] tracking-[-0.028em]">
                {service.title}
              </h3>
              <p className="text-body font-lota-grotes-que-alt text-charcoal-text leading-[1.5]">
                {service.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-surface-white rounded-[--radius-heroelement] p-10 md:p-14 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h3 className="font-recoleta text-heading md:text-heading-lg text-midnight-ink mb-4">
              Get seen and heard by the right audiences, in the right places.
            </h3>
            <p className="text-body font-lota-grotes-que-alt text-charcoal-text">
              Share more content on more platforms, so you can turn followers into customers.
            </p>
          </div>
          <div className="flex gap-4 flex-wrap justify-center">
            {['LinkedIn', 'YouTube', 'Spotify', 'Apple', 'TikTok', 'Instagram'].map((platform) => (
              <div
                key={platform}
                className="px-5 py-3 bg-canvas-creme rounded-xl font-lota-grotes-que-alt text-body-sm text-muted-slate border border-border-ash"
              >
                {platform}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
