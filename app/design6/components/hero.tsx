export default function Hero() {
  return (
    <section className="w-full overflow-hidden" style={{ background: 'linear-gradient(135deg, rgb(5, 25, 35) 0%, rgb(10, 42, 56) 100%)' }}>
      <div className="mx-auto max-w-[1200px] px-6 pt-20 pb-28 md:pt-28 md:pb-36">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <h1 className="text-[48px] md:text-[56px] lg:text-[64px] text-[#ffffff] leading-[1.07] font-bold tracking-tight" style={{ fontFamily: 'system-ui, sans-serif' }}>
            The Returns Intelligence Platform
          </h1>
          <p className="mt-6 text-[18px] md:text-[22px] text-[#c8d4e0] leading-[1.4] max-w-2xl" style={{ fontFamily: 'system-ui, sans-serif' }}>
            Retain more revenue, automate your operations, and prevent returns.
          </p>
          <div className="mt-10">
            <a
              href="#"
              className="inline-flex items-center px-[20px] py-[12px] text-[16px] font-bold rounded-[32px] transition-all hover:brightness-95"
              style={{ background: '#cfff69', color: '#051923', fontFamily: 'system-ui, sans-serif' }}
            >
              Book a demo
            </a>
          </div>
        </div>

        <div className="mt-16 max-w-5xl mx-auto">
          <div className="rounded-[16px] overflow-hidden" style={{ background: 'radial-gradient(80% 80%, rgb(0, 102, 112) 0%, rgb(0, 72, 83) 50%, rgb(0, 56, 64) 100%)' }}>
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-[12px] text-[#c8d4e0] tracking-[0.36px]" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  returns.portal — Return Portal
                </span>
              </div>

              <div className="text-[#ffffff] mb-4">
                <p className="text-[14px] text-[#c8d4e0] leading-[1.54] tracking-[0.05px]" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  What would you like to return?
                </p>
                <p className="text-[12px] text-[#cfff69] leading-[1.5] tracking-[0.36px]" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  2 Items eligible for return
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-[#0a2a38]/50 rounded-[12px] p-4 flex gap-4 items-center">
                  <div className="w-14 h-14 rounded-[8px] bg-[#1e3039] shrink-0 flex items-center justify-center text-[24px]">👟</div>
                  <div>
                    <p className="text-[14px] text-[#ffffff] font-medium" style={{ fontFamily: 'system-ui, sans-serif' }}>Trailblazer Trainer</p>
                    <p className="text-[12px] text-[#c8d4e0]" style={{ fontFamily: 'system-ui, sans-serif' }}>Black · 8</p>
                    <p className="text-[14px] text-[#cfff69]" style={{ fontFamily: 'system-ui, sans-serif' }}>€85.00</p>
                  </div>
                </div>
                <div className="bg-[#0a2a38]/50 rounded-[12px] p-4 flex gap-4 items-center">
                  <div className="w-14 h-14 rounded-[8px] bg-[#1e3039] shrink-0 flex items-center justify-center text-[24px]">🧥</div>
                  <div>
                    <p className="text-[14px] text-[#ffffff] font-medium" style={{ fontFamily: 'system-ui, sans-serif' }}>Aspen Puffa Jacket</p>
                    <p className="text-[12px] text-[#c8d4e0]" style={{ fontFamily: 'system-ui, sans-serif' }}>Blue · S</p>
                    <p className="text-[14px] text-[#cfff69]" style={{ fontFamily: 'system-ui, sans-serif' }}>€85.00</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-[#0a2a38]/50 rounded-[12px] p-4 flex gap-4 items-center opacity-60">
                <div className="w-14 h-14 rounded-[8px] bg-[#1e3039] shrink-0 flex items-center justify-center text-[24px]">👔</div>
                <div>
                  <p className="text-[14px] text-[#ffffff] font-medium" style={{ fontFamily: 'system-ui, sans-serif' }}>Mens Trunk</p>
                  <p className="text-[12px] text-[#c8d4e0]" style={{ fontFamily: 'system-ui, sans-serif' }}>Navy · M</p>
                  <p className="text-[12px] text-[#e0e0e0]" style={{ fontFamily: 'system-ui, sans-serif' }}>Not eligible for return</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
