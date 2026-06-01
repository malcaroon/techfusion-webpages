const partnerLogos = ['Klaviyo', 'DHL', 'Shopify', 'Descartes', 'Globale', 'Xentral', 'Zendesk']

const features = [
  {
    icon: '🔌',
    title: 'Integrate in a click',
    body: 'Connect to 200+ e-commerce platforms and tools with 1-click integration.',
  },
  {
    icon: '🏷️',
    title: 'Automated label creation',
    body: 'Including QR-Code labels for all major carriers which allows you to select the best return shipping method for each country.',
  },
  {
    icon: '🔧',
    title: 'Custom integration',
    body: 'Integrate with your 3PL, ERP, Customer Service tool and more to make returns automation even easier.',
  },
]

export default function Integrations() {
  return (
    <section className="w-full bg-[#eef0f2]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <h2 className="text-[48px] md:text-[56px] text-[#051923] leading-[1.07] font-bold max-w-3xl mb-16" style={{ fontFamily: 'system-ui, sans-serif' }}>
          Easy to setup and integrate with your existing tools
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mb-16">
          {partnerLogos.map((logo) => (
            <span
              key={logo}
              className="text-[14px] font-medium text-[#525252] px-4 py-2 bg-[#ffffff] rounded-[8px]"
              style={{ fontFamily: 'system-ui, sans-serif' }}
            >
              {logo}
            </span>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-[#ffffff] rounded-[16px] p-[32px] flex flex-col gap-4"
            >
              <span className="text-[28px]">{f.icon}</span>
              <h3 className="text-[22px] text-[#051923] leading-[1.27] font-semibold" style={{ fontFamily: 'system-ui, sans-serif' }}>
                {f.title}
              </h3>
              <p className="text-[14px] text-[#525252] leading-[1.54] tracking-[0.05px]" style={{ fontFamily: 'system-ui, sans-serif' }}>
                {f.body}
              </p>
            </div>
          ))}
        </div>

        <div
          className="rounded-[16px] overflow-hidden aspect-video max-w-2xl mx-auto flex items-center justify-center"
          style={{ background: 'radial-gradient(80% 80%, rgb(0, 102, 112) 0%, rgb(0, 72, 83) 50%, rgb(0, 56, 64) 100%)' }}
        >
          <span className="text-[48px]">📱</span>
        </div>
      </div>
    </section>
  )
}
