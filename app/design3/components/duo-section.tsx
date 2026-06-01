const signals = [
  'Alana posted in the "Outbound" Slack Community',
  'Closed-lost prospect Bill is looking for solutions',
  'Vicky commented on Tim Cook\'s post',
  'Past user Pauline is looking for solutions',
  'Deal blocker Ian left the company',
  'Helen shared a post on sales tactics',
  'Meta is hiring Marketers',
  'Bob visited your company\'s website',
]

interface DuoSectionProps {
  imageSrc?: string
}

export default function DuoSection({ imageSrc }: DuoSectionProps) {
  return (
    <section className="bg-canvas-white w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-bold text-phoenix-orange tracking-widest uppercase mb-3">Duo</span>
          <h2 className="text-[44px] leading-[1.1] tracking-[-1.32px] text-midnight-ink font-medium max-w-2xl">
            Transform the way you sell with{' '}
            <span className="text-phoenix-orange">Duo Copilot</span>
          </h2>
          <p className="mt-4 text-base text-muted-ash max-w-xl leading-relaxed">
            Save more than 10 hours per week with Duo&apos;s daily signals, in-depth research, and multichannel outreach.
          </p>
          <a
            href="#"
            className="mt-8 inline-flex items-center px-5 py-3 text-sm font-medium text-canvas-white bg-midnight-ink rounded-lg hover:opacity-90 transition-opacity"
          >
            Discover Duo
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="rounded-xl bg-whisper-gray aspect-[4/3] flex items-center justify-center border border-midnight-ink/10 overflow-hidden">
            {imageSrc ? (
              <img src={imageSrc} alt="Duo Copilot UI" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center">
                <div className="mx-auto mb-2 h-12 w-12 rounded-lg bg-muted-ash/20" />
                <span className="text-sm text-muted-ash">Duo Copilot UI</span>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold text-phoenix-orange tracking-widest uppercase mb-4">
              Never miss an opportunity
            </h3>
            <div className="space-y-2 max-h-[400px] overflow-hidden relative">
              {signals.map((signal, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-whisper-gray/50 text-sm text-midnight-ink"
                >
                  <div className="h-2 w-2 rounded-full bg-intelligence-blue shrink-0" />
                  <span className="truncate">{signal}</span>
                </div>
              ))}
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-canvas-white to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
