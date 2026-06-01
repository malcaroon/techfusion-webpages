interface FeatureRowProps {
  heading: string
  body: string
  linkText?: string
  reversed?: boolean
  imageSrc?: string
}

export default function FeatureRow({
  heading,
  body,
  linkText,
  reversed = false,
  imageSrc,
}: FeatureRowProps) {
  const content = (
    <div className="flex flex-col justify-center">
      <h2 className="text-[32px] md:text-[36px] leading-[1.1] tracking-[-0.02em] text-[#1B1917] font-bold">
        {heading}
      </h2>
      <p className="mt-4 text-base text-[#9894A8] leading-relaxed max-w-lg">
        {body}
      </p>
      {linkText && (
        <a
          href="#"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#3F83DB] hover:text-[#2B3EA7] transition-colors"
        >
          {linkText}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      )}
    </div>
  )

  const image = (
    <div className="rounded-2xl overflow-hidden shadow-[0_20px_25px_-5px_rgb(0_0_0_/_0.1),_0_8px_10px_-6px_rgb(0_0_0_/_0.1)]">
      {imageSrc ? (
        <img src={imageSrc} alt={heading} className="w-full object-cover" />
      ) : (
        <div className="aspect-[4/3] bg-gradient-to-br from-[#F5F5F3] to-[#EBEBED] flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-2 h-12 w-12 rounded-xl bg-white/60 flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9894A8" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
            </div>
            <span className="text-sm text-[#9894A8]">Feature image</span>
          </div>
        </div>
      )}
    </div>
  )

  return (
    <section className="bg-white w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20">
        <div className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${reversed ? 'md:grid-flow-dense' : ''}`}>
          {reversed ? (
            <>
              {image}
              {content}
            </>
          ) : (
            <>
              {content}
              {image}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
