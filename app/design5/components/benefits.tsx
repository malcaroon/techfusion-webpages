const benefits = [
  {
    title: 'Spend less time editing,\nand more time creating',
    body: 'Our platform allows any team member to contribute, streamlining the content creation process and maximizing team efficiency.',
  },
  {
    title: 'Do a lot,\nwith a little',
    body: 'A single team member can leverage Hatch to create a podcast, video clips, YouTube videos, social posts, newsletters, blog articles, and more. All for one low monthly rate.',
  },
  {
    title: 'Get better content\n(and more of it)',
    body: 'The best content is great substance, packaged in great creative. Our audio and video are done by world-class creatives, not AI tools that would have you look and sound like everyone else.',
  },
  {
    title: 'Grow\nyour audience',
    body: 'Hatch helps you reach your audience where they hang out online, hold their attention, and turn them into followers and subscribers.',
  },
  {
    title: 'Convert your audience\ninto customers',
    body: 'Turn "out-of-market" potential buyers into "in-market" customers who only want to buy from you because of the attention you\'ve held, and the trust you\'ve built.',
  },
  {
    title: 'Multiply the growth of\nyour other channels',
    body: 'Great organic content makes your ad spend go further, your outbound more effective, and your customer acquisition cost lower.',
  },
]

export default function Benefits() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <div className="flex flex-col gap-16">
          {benefits.map((benefit, i) => (
            <div
              key={benefit.title}
              className="grid md:grid-cols-2 gap-8 md:gap-16 items-start"
            >
              <div className={`${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <h3 className="font-recoleta text-heading md:text-heading-lg text-midnight-ink leading-[1.00] tracking-[-0.028em] whitespace-pre-line">
                  {benefit.title}
                </h3>
              </div>
              <div className={`${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <p className="text-body md:text-subheading font-lota-grotes-que-alt text-charcoal-text leading-[1.5]">
                  {benefit.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-surface-white rounded-[--radius-heroelement] p-10 md:p-14 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-recoleta text-heading md:text-heading-lg text-midnight-ink mb-4 leading-[1.00] tracking-[-0.028em]">
              Outsource the tedious, not the tactical
            </h3>
            <p className="text-body md:text-subheading font-lota-grotes-que-alt text-charcoal-text leading-[1.5]">
              The best content is recorded and written by your team, not junior marketers at a content agency. With Hatch, you only pay to outsource the tedious and time-consuming parts of content creation.
            </p>
            <p className="text-body md:text-subheading font-lota-grotes-que-alt text-charcoal-text leading-[1.5] mt-4">
              Which lets you spend more time on the things you should never outsource: developing and recording original insights and unique content that your buyers will love.
            </p>
          </div>
          <div className="h-64 rounded-2xl bg-orchid-pink/20 flex items-center justify-center">
            <span className="text-body font-lota-grotes-que-alt text-charcoal-text">Illustration placeholder</span>
          </div>
        </div>
      </div>
    </section>
  )
}
