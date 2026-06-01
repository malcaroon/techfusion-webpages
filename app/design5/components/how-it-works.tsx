const inputs = [
  'Live events', 'Video series', 'Podcasts', 'Webinars',
  'Digital events', 'Sales calls', 'Customer calls',
  'SME guest-interview appearances', 'Native short-form recordings',
]

const outputs = [
  'Full-length shows and series',
  'Short-form video clips',
  'Podcast episodes',
  'Written assets',
]

export default function HowItWorks() {
  return (
    <section className="w-full bg-surface-white">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24">
          <div>
            <p className="text-body-sm font-lota-grotes-que-alt font-bold text-muted-slate uppercase tracking-wider mb-6">
              Send us your raw recordings from:
            </p>
            <ul className="flex flex-col gap-3">
              {inputs.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-mint-accent shrink-0" />
                  <span className="text-body font-lota-grotes-que-alt text-charcoal-text">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-body-sm font-lota-grotes-que-alt font-bold text-muted-slate uppercase tracking-wider mb-6">
              And we&apos;ll professionally produce them into:
            </p>
            <ul className="flex flex-col gap-3">
              {outputs.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-sky-blue shrink-0" />
                  <span className="text-body font-lota-grotes-que-alt text-charcoal-text">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-body font-lota-grotes-que-alt text-charcoal-text leading-[1.5]">
              So you can reach future customers on the social and content platforms they hang out on.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
