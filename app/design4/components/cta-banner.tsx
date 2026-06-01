interface CTABannerProps {
  imageSrc?: string
}

export default function CTABanner({ imageSrc }: CTABannerProps) {
  return (
    <section className="bg-white w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="rounded-3xl bg-gradient-to-br from-[#F5F5F3] to-[#EBEBED] overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="p-8 md:p-12">
              <h2 className="text-[28px] md:text-[36px] leading-[1.1] tracking-[-0.02em] text-[#1B1917] font-bold">
                Your maps, your community.
              </h2>
              <p className="mt-4 text-base text-[#9894A8] leading-relaxed max-w-md">
                Make and share custom maps of your favorite spots. Perfect for city guides, food recs, or
                cultural tours—shareable in bio or as embeds.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#"
                  className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white rounded-lg"
                  style={{ background: 'linear-gradient(180deg, #7054FE, #5237FE)' }}
                >
                  Make your first map
                </a>
                <a
                  href="#"
                  className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-[#1B1917] bg-white rounded-lg hover:bg-[#F5F5F3] transition-colors"
                >
                  Learn more
                </a>
              </div>
            </div>
            <div className="hidden md:block h-full min-h-[300px] bg-gradient-to-br from-[#F4E4D8] to-[#FAF2EC]" />
          </div>
        </div>
      </div>
    </section>
  )
}
