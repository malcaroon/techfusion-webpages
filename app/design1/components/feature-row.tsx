import React from 'react'

interface FeatureRowProps {
  reversed?: boolean
  imageAspect?: string
  heading: string
  body: string
  linkText?: string
  linkHref?: string
  limeCard?: boolean
}

function PlaceholderImage({ aspect = 'aspect-[4/3]' }: { aspect?: string }) {
  return (
    <div className={`${aspect} rounded-[26px] bg-stone/20 flex items-center justify-center border border-stone/30 w-full`}>
      <div className="text-center">
        <div className="mx-auto mb-2 h-10 w-10 rounded-lg bg-stone/40" />
        <span className="text-sm text-graphite">Illustration</span>
      </div>
    </div>
  )
}

export default function FeatureRow({
  reversed = false,
  imageAspect,
  heading,
  body,
  linkText,
  linkHref = '#',
  limeCard = false,
}: FeatureRowProps) {
  const Content = (
    <div className={`rounded-[26px] p-8 md:p-10 flex flex-col justify-center ${limeCard ? 'bg-electric-lime' : ''}`}>
      {limeCard && (
        <span className="inline-flex items-center gap-1 text-[13px] font-medium text-near-black bg-pure-white/80 px-3 py-1 rounded-lg mb-4 w-fit">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          Featured
        </span>
      )}
      <h2 className={`text-[32px] leading-[1.1] font-medium ${limeCard ? 'text-near-black' : 'text-near-black'}`}>
        {heading}
      </h2>
      <p className={`mt-4 text-base leading-[1.5] ${limeCard ? 'text-near-black' : 'text-graphite'} max-w-lg`}>
        {body}
      </p>
      {linkText && (
        <a
          href={linkHref}
          className={`mt-8 inline-flex items-center gap-2 text-base self-start border rounded-[26px] px-5 py-3.5 ${
            limeCard
              ? 'border-near-black text-near-black'
              : 'border-near-black text-near-black'
          } hover:opacity-70 transition-opacity`}
        >
          {linkText}
        </a>
      )}
    </div>
  )

  const Image = (
    <PlaceholderImage aspect={imageAspect || 'aspect-[4/3]'} />
  )

  return (
    <div className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${limeCard ? '' : ''}`}>
      {reversed ? (
        <>
          {Content}
          {Image}
        </>
      ) : (
        <>
          {Image}
          {Content}
        </>
      )}
    </div>
  )
}
