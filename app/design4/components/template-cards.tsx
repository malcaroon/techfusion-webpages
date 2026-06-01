const templates = [
  { title: 'Shop local guide map', desc: 'Guide for shopping local' },
  { title: 'City Guide', desc: 'Guide for your trip or city' },
  { title: 'Countries visited map', desc: 'Map of countries visited.' },
  { title: 'Startup Directory', desc: 'Show startups on a map.' },
  { title: 'Business directory map', desc: 'Directory for local businesses' },
  { title: 'Member directory map', desc: 'Share members, businesses, profiles' },
]

export default function TemplateCards() {
  return (
    <section className="bg-white w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20">
        <h2 className="text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.02em] text-[#1B1917] font-bold text-center max-w-2xl mx-auto">
          How to make a community map?
        </h2>
        <p className="mt-3 text-base text-[#9894A8] text-center max-w-xl mx-auto">
          To make a custom community map, start with a map template or use PamPam&apos;s map maker to make a map
          from scratch. Each template is fully customizable and ready to embed.
        </p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((t) => (
            <a
              key={t.title}
              href="#"
              className="group rounded-2xl bg-[#F5F5F3] overflow-hidden hover:bg-[#FAF2EC] transition-colors"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-white to-[#EBEBED] flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-2 h-10 w-10 rounded-xl bg-white/60 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9894A8" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <span className="text-xs text-[#9894A8]">Template</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-[#1B1917] group-hover:text-[#3F83DB] transition-colors">
                  {t.title}
                </h3>
                <p className="mt-1 text-xs text-[#9894A8]">{t.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
