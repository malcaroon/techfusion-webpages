interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  company?: string
  avatarSrc?: string
  logoSrc?: string
  className?: string
}

export default function TestimonialCard({
  quote,
  author,
  role,
  company,
  avatarSrc,
  logoSrc,
  className = '',
}: TestimonialCardProps) {
  return (
    <div
      className={`bg-canvas-white rounded-xl p-6 md:p-8 shadow-[rgba(17,17,17,0.02)_0px_-6px_6px_0px,rgba(17,17,17,0.01)_0px_-23px_9px_0px] ${className}`}
    >
      {logoSrc ? (
        <img src={logoSrc} alt={company || ''} className="h-5 w-16 object-contain mb-4" />
      ) : (
        <div className="h-5 w-16 rounded bg-whisper-gray mb-4" />
      )}
      <p className="text-sm text-midnight-ink leading-relaxed">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3 pt-4 border-t border-midnight-ink/5">
        {avatarSrc ? (
          <img src={avatarSrc} alt={author} className="h-10 w-10 rounded-full object-cover" />
        ) : (
          <div className="h-10 w-10 rounded-full bg-whisper-gray flex items-center justify-center">
            <span className="text-xs font-medium text-muted-ash">{author.split(' ').map(n => n[0]).join('')}</span>
          </div>
        )}
        <div>
          <p className="text-sm font-medium text-midnight-ink">{author}</p>
          <p className="text-xs text-muted-ash">{role}{company ? ` · ${company}` : ''}</p>
        </div>
      </div>
    </div>
  )
}
