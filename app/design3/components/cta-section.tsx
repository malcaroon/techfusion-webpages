export default function CTASection() {
  return (
    <section className="bg-midnight-ink w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
        <h2 className="text-[44px] leading-[1.1] tracking-[-1.32px] text-canvas-white font-medium max-w-2xl mx-auto">
          Start your super sales journey
        </h2>

        <div className="mt-8 flex w-full max-w-md mx-auto items-center gap-3">
          <div className="flex-1 relative">
            <input
              type="email"
              placeholder="Enter your work email"
              className="w-full h-12 px-4 text-sm text-canvas-white bg-midnight-violet border border-[rgba(255,255,255,0.08)] rounded-xl outline-none focus:border-canvas-white/20 transition-colors placeholder:text-canvas-white/40"
            />
          </div>
          <a
            href="#"
            className="inline-flex items-center px-5 py-3 text-sm font-medium text-midnight-ink bg-canvas-white rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Get free trial
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-muted-ash">
          <div className="flex items-center gap-2">
            <svg width="60" height="12" viewBox="0 0 60 12" fill="none">
              <path d="M6 0l1.85 3.73L12 4.27l-3 2.92.71 4.12L6 8.9l-3.71 2.41.71-4.12L0 4.27l4.15-.54L6 0z" fill="#f6b83e"/>
              <path d="M18 0l1.85 3.73L24 4.27l-3 2.92.71 4.12L18 8.9l-3.71 2.41.71-4.12L12 4.27l4.15-.54L18 0z" fill="#f6b83e"/>
              <path d="M30 0l1.85 3.73L36 4.27l-3 2.92.71 4.12L30 8.9l-3.71 2.41.71-4.12L24 4.27l4.15-.54L30 0z" fill="#f6b83e"/>
              <path d="M42 0l1.85 3.73L48 4.27l-3 2.92.71 4.12L42 8.9l-3.71 2.41.71-4.12L36 4.27l4.15-.54L42 0z" fill="#f6b83e"/>
              <path d="M54 0l1.85 3.73L60 4.27l-3 2.92.71 4.12L54 8.9l-3.71 2.41.71-4.12L48 4.27l4.15-.54L54 0z" fill="#d1d5db"/>
            </svg>
            <span className="text-canvas-white/60">4.7 stars on G2</span>
          </div>
          <span className="text-canvas-white/20">|</span>
          <span className="text-canvas-white/60">Capterra 4.6</span>
          <span className="text-canvas-white/20">|</span>
          <span className="flex items-center gap-1">
            <span className="font-bold text-canvas-white/80">Gartner</span>
            <span className="text-canvas-white/60">Cool Vendor</span>
          </span>
        </div>
      </div>
    </section>
  )
}
