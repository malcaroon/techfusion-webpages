const steps = [
  {
    num: 1,
    title: 'Add places',
    desc: 'Search for spots, paste text, or use AI to make a map instantly.',
  },
  {
    num: 2,
    title: 'Personalize it',
    desc: 'Upload your own stickers or use our design set to customize your map.',
  },
  {
    num: 3,
    title: 'Share anywhere',
    desc: 'Embed your map on your website, add it to your link in bio, or post screenshots on Instagram.',
  },
  {
    num: 4,
    title: 'Update anytime',
    desc: 'Edit your maps whenever you want—changes update instantly.',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-white w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20">
        <h2 className="text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.02em] text-[#1B1917] font-bold text-center">
          How it works
        </h2>
        <p className="mt-3 text-base text-[#9894A8] text-center">
          Making and sharing a map takes just a few steps.
        </p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="flex flex-col">
              <div className="rounded-2xl bg-[#F5F5F3] aspect-[4/3] flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="mx-auto mb-2 h-12 w-12 rounded-xl bg-white/60 flex items-center justify-center">
                    <span className="text-lg font-bold text-[#3F83DB]">{step.num}</span>
                  </div>
                  <span className="text-xs text-[#9894A8]">Step {step.num}</span>
                </div>
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#1B1917]">{step.title}</h3>
              <p className="mt-1 text-sm text-[#9894A8] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
