export default function Hero() {
  return (
    <section className="w-full overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto relative">
          <h1 className="font-recoleta text-[48px] md:text-[64px] lg:text-[72px] text-midnight-ink leading-[1.00] tracking-[-0.028em]">
            Your Video Agency of Record.
            <br />
            <span className="bg-mint-accent px-1">Every Format.</span> Every Platform.
          </h1>
          <p className="mt-6 text-body md:text-subheading font-lota-grotes-que-alt text-charcoal-text leading-[1.5] max-w-3xl">
            Most marketing teams have a video program in their head that they can&apos;t fully produce. Hatch gives you the production capacity and platform expertise to close that gap. One team, every format, one monthly retainer.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center px-[28.8px] py-[9.6px] text-body font-lota-grotes-que-alt font-bold text-midnight-ink bg-mint-accent border border-deep-violet rounded-[--radius-buttons] hover:brightness-95 transition-all"
            >
              Book A Call
            </a>
            <a
              href="#"
              className="inline-flex items-center px-[28.8px] py-[9.6px] text-body font-lota-grotes-que-alt font-bold text-midnight-ink bg-surface-white border border-deep-violet rounded-[--radius-buttons] hover:bg-mint-accent/20 transition-colors"
            >
              See Plans
            </a>
          </div>
        </div>

        <div className="mt-20 flex justify-center gap-6 flex-wrap">
          <div className="w-20 h-20 md:w-28 md:h-28 rounded-[--radius-heroelement] bg-sky-blue/30 flex items-center justify-center">
            <span className="text-3xl md:text-4xl">😊</span>
          </div>
          <div className="w-16 h-16 md:w-24 md:h-24 rounded-[--radius-heroelement] bg-orchid-pink/30 flex items-center justify-center">
            <span className="text-2xl md:text-3xl">✨</span>
          </div>
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-[--radius-heroelement] bg-sunset-orange/30 flex items-center justify-center">
            <span className="text-3xl md:text-4xl">🎉</span>
          </div>
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-[--radius-heroelement] bg-mint-accent/30 flex items-center justify-center">
            <span className="text-2xl md:text-3xl">💬</span>
          </div>
        </div>
      </div>
    </section>
  )
}
