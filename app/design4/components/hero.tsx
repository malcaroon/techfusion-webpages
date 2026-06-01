interface HeroProps {
  imageSrc?: string
}

export default function Hero({ imageSrc }: HeroProps) {
  return (
    <section className="bg-white w-full overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <h1 className="text-[48px] md:text-[56px] leading-[1.05] tracking-[-0.03em] text-[#1B1917] font-bold">
            Make custom maps for your community
          </h1>
          <p className="mt-5 text-lg text-[#9894A8] max-w-2xl leading-relaxed">
            PamPam is an AI map maker for communities and creators. Collect your favorite places, guides, and
            videos into a custom map you can share in your link in bio or Substack.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#"
              className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white rounded-lg"
              style={{ background: 'linear-gradient(180deg, #7054FE, #5237FE)' }}
            >
              Your app
            </a>
            <a
              href="#"
              className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-[#1B1917] bg-[#F5F5F3] rounded-lg hover:bg-[#EBEBED] transition-colors"
            >
              Your guides
            </a>
          </div>
        </div>

        <div className="mt-16 max-w-5xl mx-auto">
          <div className="rounded-2xl overflow-hidden shadow-[0_20px_25px_-5px_rgb(0_0_0_/_0.1),_0_8px_10px_-6px_rgb(0_0_0_/_0.1)]">
            {imageSrc ? (
              <img src={imageSrc} alt="PamPam community maps" className="w-full object-cover" />
            ) : (
              <div className="aspect-video bg-gradient-to-br from-[#FAF2EC] to-[#F4E4D8] flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-3 h-16 w-16 rounded-2xl bg-white/60 flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1B1917" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <span className="text-sm text-[#9894A8]">Hero screenshot</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
