const loves = [
  { name: 'Agnieszka Hayashida', role: 'Business Development Director at Bouncer', quote: 'The UI is clean, intuitive, and makes managing sequences really easy. It saves me hours every week.' },
  { name: 'Aidan Aguirre', role: 'Business Development at Centage', quote: 'I instantly fell in love with the conditional and A/B messaging in sequences, robust search filters, and hyper-relevant intent triggers.' },
  { name: 'Alexandra Giraldo', role: 'Global SDR Manager at Cabify', quote: 'We were using 7 different tools — now we\'re just using Amplemarket to do it all.' },
  { name: 'Aline Louzada', role: 'Growth at Clara', quote: 'Amplemarket is very easy to use, and the platform is user-friendly and intuitive.' },
]

interface WallOfLoveProps {
  avatarImages?: string[]
}

export default function WallOfLove({ avatarImages }: WallOfLoveProps) {
  return (
    <section className="bg-canvas-white w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="text-[28px] leading-[1.1] tracking-[-0.48px] text-midnight-ink font-medium text-center mb-12">
          Some love from our customers!
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {loves.map((item, i) => (
            <div
              key={i}
              className="rounded-xl bg-whisper-gray p-5 border border-midnight-ink/5"
            >
              <div className="flex items-center gap-3 mb-3">
                {avatarImages?.[i] ? (
                  <img src={avatarImages[i]} alt={item.name} className="h-10 w-10 rounded-full object-cover" />
                ) : (
                  <div className="h-10 w-10 rounded-full bg-muted-ash/20 flex items-center justify-center">
                    <span className="text-xs font-medium text-muted-ash">
                      {item.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-midnight-ink">{item.name}</p>
                  <p className="text-xs text-muted-ash">{item.role}</p>
                </div>
              </div>
              <p className="text-sm text-midnight-ink leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
