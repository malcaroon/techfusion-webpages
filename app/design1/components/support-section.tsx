export default function SupportSection() {
  return (
    <section className="bg-pure-white w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-heading leading-[1.1] font-medium text-near-black">
            Wherever you are, we&apos;ve got you covered
          </h2>
          <p className="mt-4 text-subheading leading-[1.4] text-graphite max-w-2xl mx-auto">
            Whether it&apos;s intelligent automation or real human help, Perk gives you the best of both worlds.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-[26px] bg-near-black p-8 md:p-10 flex flex-col">
            <div className="aspect-[4/3] rounded-[26px] bg-charcoal flex items-center justify-center mb-6 border border-white/10">
              <div className="h-10 w-10 rounded-full bg-electric-lime flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#14140f" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
              </div>
            </div>
            <h3 className="text-heading-sm leading-[1.2] font-medium text-pure-white">
              24/7 support
            </h3>
            <p className="mt-3 text-base leading-[1.5] text-graphite">
              Our customer support works around the clock so you don&apos;t have to. Local-language experts help your travellers whenever they need it.
            </p>
            <a
              href="#"
              className="mt-8 inline-flex items-center gap-2 text-base text-pure-white border border-pure-white rounded-[26px] px-5 py-3.5 self-start hover:opacity-70 transition-opacity"
            >
              Learn more
            </a>
          </div>

          <div className="rounded-[26px] bg-parchment-card p-8 md:p-10 flex flex-col">
            <div className="aspect-[4/3] rounded-[26px] bg-stone/20 flex items-center justify-center mb-6 border border-stone/30">
              <div className="h-10 w-10 rounded-full bg-electric-lime flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#14140f" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
            </div>
            <h3 className="text-heading-sm leading-[1.2] font-medium text-near-black">
              Flexible travel protection
            </h3>
            <p className="mt-3 text-base leading-[1.5] text-graphite">
              Cancel or change any trip with ease and recover at least 80% of your spend—so your travelers stay stress-free and your business stays in control.
            </p>
            <a
              href="#"
              className="mt-8 inline-flex items-center gap-2 text-base text-near-black border border-near-black rounded-[26px] px-5 py-3.5 self-start hover:opacity-70 transition-opacity"
            >
              Learn more
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
