import React from 'react'

interface FeatureCardProps {
  variant?: 'white' | 'cream' | 'dark' | 'lime'
  illustration?: React.ReactNode
  heading: string
  body: string
  linkText?: string
  linkHref?: string
  className?: string
}

const bgMap = {
  white: 'bg-pure-white',
  cream: 'bg-parchment-card',
  dark: 'bg-near-black',
  lime: 'bg-electric-lime',
}

const textMap = {
  white: 'text-near-black',
  cream: 'text-near-black',
  dark: 'text-pure-white',
  lime: 'text-near-black',
}

const bodyMap = {
  white: 'text-graphite',
  cream: 'text-graphite',
  dark: 'text-graphite',
  lime: 'text-near-black',
}

export default function FeatureCard({
  variant = 'white',
  illustration,
  heading,
  body,
  linkText,
  linkHref = '#',
  className = '',
}: FeatureCardProps) {
  return (
    <div className={`rounded-[26px] ${bgMap[variant]} p-6 md:p-8 flex flex-col ${className}`}>
      {illustration && (
        <div className="mb-6">
          {illustration}
        </div>
      )}
      <h3 className={`text-heading-sm leading-[1.2] font-medium ${textMap[variant]}`}>
        {heading}
      </h3>
      <p className={`mt-3 text-base leading-[1.5] ${bodyMap[variant]}`}>
        {body}
      </p>
      {linkText && (
        <a
          href={linkHref}
          className={`mt-auto pt-6 inline-flex items-center gap-2 text-base ${
            variant === 'dark' ? 'text-pure-white' : 'text-near-black'
          } hover:opacity-70 transition-opacity ${
            variant === 'dark'
              ? 'border border-pure-white rounded-[26px] px-4 py-3 self-start'
              : 'border border-near-black rounded-[26px] px-4 py-3 self-start'
          }`}
        >
          {linkText}
        </a>
      )}
    </div>
  )
}
