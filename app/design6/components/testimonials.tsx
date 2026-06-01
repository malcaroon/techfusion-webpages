const testimonials = [
  {
    metric: '95%',
    label: 'of customers praise the easy process',
    quote: 'The 8returns portal has transformed our customer experience. Our shoppers love how easy it is to initiate returns.',
    name: 'Weronika Poplawska',
    role: 'Junior E-Commerce',
    brand: 'FILA',
  },
  {
    metric: '100%',
    label: 'fully automated returns process',
    quote: 'We can process returns and refunds automatically right away — the process runs with minimal manual effort.',
    name: 'Weronika Poplawska',
    role: 'Junior E-Commerce Content Manager',
    brand: 'LeGer by Lena Gercke',
  },
  {
    metric: '80%',
    label: 'fewer tickets in customer support',
    quote: 'Every status email is automatically sent to our customers. Overall, this gives us up to four hours more time per day!',
    name: 'Martin Lutz',
    role: 'Lead of Customer Happiness',
    brand: 'GOT BAG',
  },
  {
    metric: '50%',
    label: 'time savings thanks to smart automation',
    quote: 'We made more revenue through store credit in the first month already. It\'s a great feature because all parties save the money movement.',
    name: 'Matthias Ganglbauer',
    role: 'Head of Support',
    brand: 'Olakala',
  },
  {
    metric: '75%',
    label: 'time savings on processing returns',
    quote: 'The automation features have freed up our team to focus on what matters most.',
    name: 'Operations Team',
    role: 'Operations Team',
    brand: 'Woods & Waves',
  },
  {
    metric: '4.6★',
    label: 'Trusted Shops rating after optimization',
    quote: '8returns has the best mix of UI, smart automations, and personalization options for us.',
    name: 'Lucian Berkmüller',
    role: 'Head of Operations',
    brand: 'emma & noah',
  },
]

export default function Testimonials() {
  return (
    <section className="w-full bg-[#eef0f2]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-[48px] md:text-[56px] text-[#051923] leading-[1.07] font-bold" style={{ fontFamily: 'system-ui, sans-serif' }}>
            What our customers are saying
          </h2>
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-2 text-[14px] font-medium text-[#051923] hover:underline"
            style={{ fontFamily: 'system-ui, sans-serif' }}
          >
            View all
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name + t.brand}
              className="bg-[#ffffff] rounded-[16px] overflow-hidden flex flex-col"
              style={{ boxShadow: 'rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px' }}
            >
              <div className="aspect-[3/2] bg-[#051923] flex items-center justify-center">
                <span className="text-[#ffffff] text-[24px] font-bold" style={{ fontFamily: 'system-ui, sans-serif' }}>{t.brand}</span>
              </div>
              <div className="p-[32px] flex flex-col gap-3 flex-1">
                <div>
                  <p className="text-[32px] font-bold text-[#051923] leading-[1.16]" style={{ fontFamily: 'system-ui, sans-serif' }}>{t.metric}</p>
                  <p className="text-[12px] text-[#525252] uppercase tracking-[0.36px] leading-[1.5]" style={{ fontFamily: 'system-ui, sans-serif' }}>{t.label}</p>
                </div>
                <p className="text-[14px] text-[#525252] leading-[1.54] tracking-[0.05px] flex-1" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-3 border-t border-[#e0e0e0]">
                  <p className="text-[14px] font-medium text-[#051923]" style={{ fontFamily: 'system-ui, sans-serif' }}>{t.name}</p>
                  <p className="text-[12px] text-[#525252] tracking-[0.36px]" style={{ fontFamily: 'system-ui, sans-serif' }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#051923] hover:underline"
            style={{ fontFamily: 'system-ui, sans-serif' }}
          >
            View all
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
