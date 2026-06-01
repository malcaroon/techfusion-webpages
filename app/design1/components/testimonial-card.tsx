interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  linkText?: string
  linkHref?: string
}

export default function TestimonialCard({
  quote,
  author,
  role,
  linkText,
  linkHref = '#',
}: TestimonialCardProps) {
  return (
    <div className="rounded-[26px] bg-pure-white p-6 md:p-8 border border-stone/30 flex flex-col">
      <div className="h-5 w-16 rounded-[4px] bg-stone/30 mb-4" />
      <p className="text-base leading-[1.5] text-near-black flex-1">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-6 pt-6 border-t border-stone/20">
        <p className="text-sm font-medium text-near-black">{author}</p>
        <p className="text-sm text-graphite">{role}</p>
      </div>
      {linkText && (
        <a
          href={linkHref}
          className="mt-4 inline-flex items-center gap-2 text-sm text-near-black border border-near-black rounded-[26px] px-4 py-2.5 self-start hover:opacity-70 transition-opacity"
        >
          {linkText}
        </a>
      )}
    </div>
  )
}
