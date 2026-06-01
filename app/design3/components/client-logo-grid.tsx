const clients = [
  { name: 'Mistral AI', migratedFrom: 'Apollo' },
  { name: 'Pylon', migratedFrom: 'Outreach' },
  { name: 'Omni', migratedFrom: 'ZoomInfo + Outreach' },
  { name: 'Wasabi', migratedFrom: 'ZoomInfo + Outreach' },
  { name: 'Ceros', migratedFrom: 'Salesloft' },
  { name: 'Clara', migratedFrom: 'Apollo' },
  { name: 'Momentum', migratedFrom: 'Apollo + Cognism' },
  { name: 'Cerebras', migratedFrom: 'Outreach + Seamless' },
]

interface ClientLogoGridProps {
  logoImages?: string[]
}

export default function ClientLogoGrid({ logoImages }: ClientLogoGridProps) {
  return (
    <section className="bg-whisper-gray w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <h2 className="text-center text-sm font-medium text-muted-ash mb-8">
          Trusted by thousands of teams
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clients.map((client, i) => (
            <div
              key={i}
              className="bg-canvas-white rounded-xl p-5 flex flex-col items-center text-center"
            >
              <div className="h-8 w-24 rounded-md bg-whisper-gray flex items-center justify-center mb-4 overflow-hidden">
                {logoImages?.[i] ? (
                  <img src={logoImages[i]} alt={client.name} className="h-full w-full object-contain" />
                ) : (
                  <span className="text-xs font-medium text-muted-ash/60">{client.name}</span>
                )}
              </div>
              <span className="text-xs text-muted-ash">
                Migrated off {client.migratedFrom}
              </span>
              <div className="mt-3 flex items-center gap-1">
                <span className="text-xs text-intelligence-blue font-medium">See all customers</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-intelligence-blue">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
