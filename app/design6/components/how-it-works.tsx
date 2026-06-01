const steps = [
  {
    icon: '⚙️',
    title: 'Customize to fit your brand',
    body: 'Define your return policy and customize the branding to match your brand\'s unique identity, ensuring a consistent and branded experience for your customers.',
  },
  {
    icon: '🔄',
    title: 'Seamless returns for customers',
    body: 'Customers can easily initiate a return, choose exchanges, store credit, or a refund, and receive their return shipping label – all in a smooth, user-friendly portal.',
  },
  {
    icon: '📊',
    title: 'Track and process effortlessly',
    body: 'Monitor returns in your dashboard, manage them in your warehouse or connect your 3PL partner for real-time status updates. Let our platform handle the heavy lifting.',
  },
]

export default function HowItWorks() {
  return (
    <section className="w-full bg-[#ffffff]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <h2 className="text-[48px] md:text-[56px] text-[#051923] leading-[1.07] font-bold mb-16" style={{ fontFamily: 'system-ui, sans-serif' }}>
          How it works
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={step.title} className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="text-[32px]">{step.icon}</span>
                <span className="text-[12px] font-semibold text-[#525252] tracking-[0.36px] uppercase" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  Step {i + 1}
                </span>
              </div>
              <h3 className="text-[22px] text-[#051923] leading-[1.27] font-semibold" style={{ fontFamily: 'system-ui, sans-serif' }}>
                {step.title}
              </h3>
              <p className="text-[14px] text-[#525252] leading-[1.54] tracking-[0.05px]" style={{ fontFamily: 'system-ui, sans-serif' }}>
                {step.body}
              </p>
              <div className="mt-4 aspect-[4/3] rounded-[16px] flex items-center justify-center" style={{ background: 'radial-gradient(80% 80%, rgb(0, 102, 112) 0%, rgb(0, 72, 83) 50%, rgb(0, 56, 64) 100%)' }}>
                <span className="text-[48px]">{['👟', '📦', '📈'][i]}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="#"
            className="inline-flex items-center px-[20px] py-[12px] text-[16px] font-bold rounded-[32px] transition-all hover:brightness-95"
            style={{ background: '#cfff69', color: '#051923', fontFamily: 'system-ui, sans-serif' }}
          >
            Book a demo
          </a>
        </div>
      </div>
    </section>
  )
}
