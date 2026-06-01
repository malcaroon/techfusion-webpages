export default function Hero() {
  return (
    <section className="bg-warm-cream w-full overflow-hidden">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center px-6 pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="relative flex flex-col items-center text-center max-w-4xl">
          <span className="inline-flex items-center gap-1.5 bg-pure-white text-near-black text-[13px] font-medium px-3 py-1 rounded-lg mb-8 border border-stone/40">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            New — AI-powered expense management
          </span>

          <h1 className="text-display leading-[0.89] tracking-[-2.7px] text-near-black font-medium max-w-5xl">
            The intelligent platform for travel and spend
          </h1>

          <p className="mt-6 text-[20px] leading-[1.4] text-graphite max-w-2xl">
            Automate travel, expenses, and policies in one platform.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center px-6 py-4 text-base font-medium text-near-black bg-electric-lime border border-near-black rounded-[26px] hover:brightness-95 transition-all"
            >
              Book a demo
            </a>
            <a
              href="#"
              className="inline-flex items-center px-6 py-4 text-base text-near-black bg-transparent border border-near-black rounded-[26px] hover:bg-near-black/5 transition-colors"
            >
              Get started
            </a>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-graphite">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span>4.7 stars</span>
            <span className="text-stone">·</span>
            <span>+1,939 reviews</span>
          </div>
        </div>

        <div className="relative mt-16 w-full max-w-5xl">
          <div className="relative mx-auto aspect-[4/3] max-w-[500px] rounded-[26px] bg-stone/30 flex items-center justify-center border border-stone/40">
            <div className="text-center">
              <div className="mx-auto mb-3 h-16 w-10 rounded-lg bg-stone/50" />
              <span className="text-sm text-graphite">Phone mockup</span>
            </div>
          </div>

          <div className="absolute -left-4 top-8 hidden md:block w-56 rounded-[26px] bg-pure-white p-4 border border-stone/30">
            <div className="mb-3 h-3 w-20 rounded-[8px] bg-near-black/10" />
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-electric-lime" />
                <div className="h-3 flex-1 rounded-[8px] bg-near-black/10" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-mint-confirm/30" />
                <div className="h-3 flex-1 rounded-[8px] bg-near-black/10" />
              </div>
            </div>
          </div>

          <div className="absolute -right-4 top-4 hidden md:block w-52 rounded-[26px] bg-pure-white p-4 border border-stone/30">
            <div className="mb-3 h-3 w-24 rounded-[8px] bg-near-black/10" />
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-mint-confirm" />
                <div className="h-3 flex-1 rounded-[8px] bg-near-black/10" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-coral-alert" />
                <div className="h-3 flex-1 rounded-[8px] bg-near-black/10" />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-4 right-8 hidden md:block w-48 rounded-[26px] bg-pure-white p-4 border border-stone/30">
            <div className="mb-3 h-3 w-16 rounded-[8px] bg-near-black/10" />
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-near-black/5" />
              <div className="h-3 flex-1 rounded-[8px] bg-near-black/10" />
            </div>
            <div className="mt-2 h-3 w-32 rounded-[8px] bg-electric-lime/50" />
          </div>
        </div>
      </div>
    </section>
  )
}
