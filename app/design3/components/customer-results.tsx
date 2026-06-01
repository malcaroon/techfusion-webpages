const results = [
  { stat: '78%+', label: 'open rate', company: 'Sendoso' },
  { stat: '150+', label: 'enterprise opps', company: 'DataStax' },
  { stat: '2h', label: 'saved per week', company: 'Ceros' },
  { stat: '25%', label: 'interested rate', company: 'Wasabi' },
  { stat: '9x', label: 'ROI on signals', company: 'Vanta' },
  { stat: '4x', label: 'customer base', company: 'Momentum' },
]

interface CustomerResultsProps {
  resultLogos?: string[]
  testimonialAvatars?: string[]
}

export default function CustomerResults({ resultLogos, testimonialAvatars }: CustomerResultsProps) {
  return (
    <section className="bg-canvas-white w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="text-[44px] leading-[1.1] tracking-[-1.32px] text-midnight-ink font-medium text-center max-w-xl mx-auto mb-12">
          Real results from real customers
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((result, i) => (
            <div
              key={i}
              className="rounded-xl bg-canvas-white p-6 shadow-[rgba(17,17,17,0.02)_0px_-6px_6px_0px,rgba(17,17,17,0.01)_0px_-23px_9px_0px] border border-midnight-ink/5 flex flex-col"
            >
              {resultLogos?.[i] ? (
                <img src={resultLogos[i]} alt={result.company} className="h-5 w-16 object-contain mb-4" />
              ) : (
                <div className="h-5 w-16 rounded bg-whisper-gray mb-4" />
              )}
              <div className="flex-1">
                <p className="text-4xl font-bold text-midnight-ink">{result.stat}</p>
                <p className="text-sm text-muted-ash mt-1">{result.label}</p>
              </div>
              <a
                href="#"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-intelligence-blue hover:opacity-80"
              >
                Read story
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-whisper-gray p-8 flex items-center gap-4">
            {testimonialAvatars?.[0] ? (
              <img src={testimonialAvatars[0]} alt="Giuseppe Colucci" className="h-14 w-14 rounded-full object-cover shrink-0" />
            ) : (
              <div className="h-14 w-14 rounded-full bg-muted-ash/20 shrink-0" />
            )}
            <div>
              <p className="text-sm text-midnight-ink leading-relaxed">
                &ldquo;Amplemarket has helped revive our pipeline and create over €2M in business opportunities.&rdquo;
              </p>
              <p className="text-sm font-medium text-midnight-ink mt-2">Giuseppe Colucci</p>
              <p className="text-xs text-muted-ash">Senior VP of Growth · Storylake</p>
            </div>
          </div>
          <div className="rounded-xl bg-whisper-gray p-8 flex items-center gap-4">
            {testimonialAvatars?.[1] ? (
              <img src={testimonialAvatars[1]} alt="Jared Ribble" className="h-14 w-14 rounded-full object-cover shrink-0" />
            ) : (
              <div className="h-14 w-14 rounded-full bg-muted-ash/20 shrink-0" />
            )}
            <div>
              <p className="text-sm text-midnight-ink leading-relaxed">
                &ldquo;Having the ability to automate multiple sequences has been a huge upgrade from other tools.&rdquo;
              </p>
              <p className="text-sm font-medium text-midnight-ink mt-2">Jared Ribble</p>
              <p className="text-xs text-muted-ash">Senior BD Manager · HPE</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
