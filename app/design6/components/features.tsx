const tabs = ['Returns automation', 'Customer retention', 'Returns prevention']

const features = [
  {
    title: 'Self-serve returns portal',
    body: "Enhance customer satisfaction and reduce support workload with our automated returns portal. Customers can initiate, track, and manage returns on their own.",
    link: 'Learn more: Self-serve returns portal',
  },
  {
    title: 'Automate your Return Logistics',
    body: 'Automate manual tasks and gain full transparency with 8returns\' comprehensive logistics solution for seamless return processing.',
    link: 'Learn more: Automate your Return Logistics',
  },
  {
    title: 'Customizable return policy',
    body: 'Save time, reduce costs, and promote sustainability with dynamic return policies tailored to your business needs.',
    link: 'Learn more: Customizable return policy',
  },
]

export default function Features() {
  return (
    <section className="w-full bg-[#eef0f2]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <h2 className="text-[48px] md:text-[56px] text-[#051923] leading-[1.07] font-bold max-w-3xl mb-10" style={{ fontFamily: 'system-ui, sans-serif' }}>
          Deliver a first-class personalized customer experience
        </h2>

        <div className="flex flex-wrap gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              className="px-[20px] py-[8px] text-[14px] font-medium rounded-[32px] border transition-colors"
              style={{
                background: tab === 'Returns automation' ? '#cfff69' : '#ffffff',
                color: '#051923',
                borderColor: tab === 'Returns automation' ? '#cfff69' : '#e0e0e0',
                fontFamily: 'system-ui, sans-serif',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-[#ffffff] rounded-[16px] overflow-hidden flex flex-col"
              style={{ boxShadow: 'rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px' }}
            >
              <div className="aspect-[4/3] flex items-center justify-center" style={{ background: 'radial-gradient(80% 80%, rgb(0, 102, 112) 0%, rgb(0, 72, 83) 50%, rgb(0, 56, 64) 100%)' }}>
                <span className="text-[40px]">📋</span>
              </div>
              <div className="p-[32px] flex flex-col flex-1">
                <h3 className="text-[22px] text-[#051923] leading-[1.27] font-semibold mb-3" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  {f.title}
                </h3>
                <p className="text-[14px] text-[#525252] leading-[1.54] tracking-[0.05px] mb-4 flex-1" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  {f.body}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#051923] hover:underline"
                  style={{ fontFamily: 'system-ui, sans-serif' }}
                >
                  {f.link}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
