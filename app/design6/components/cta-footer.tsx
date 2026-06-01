const footerColumns = [
  {
    heading: 'Platform',
    links: [
      'Self-serve returns portal', 'Logistics', 'Customizable return policy',
      'Exchanges', 'Store credit', 'Shop now', 'Custom return types',
      'Insights', 'Returns assistant',
    ],
  },
  {
    heading: 'Resources',
    links: ['Blog', 'Customer Stories', 'Partner Directory', 'Pricing'],
  },
  {
    heading: 'Company',
    links: ['About Us', 'Careers', 'Contact', 'Install Shopify App'],
  },
]

export default function CTAFooter() {
  return (
    <>
      <section className="w-full bg-[#eef0f2]">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <div className="bg-[#ffffff] rounded-[16px] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8"
            style={{ boxShadow: 'rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px' }}>
            <div>
              <h2 className="text-[48px] md:text-[56px] text-[#051923] leading-[1.07] font-bold" style={{ fontFamily: 'system-ui, sans-serif' }}>
                Automate and manage your returns easily starting now
              </h2>
            </div>
            <div className="flex gap-4 shrink-0">
              <a
                href="#"
                className="inline-flex items-center px-[20px] py-[12px] text-[16px] font-bold rounded-[32px] transition-all hover:brightness-95"
                style={{ background: '#cfff69', color: '#051923', fontFamily: 'system-ui, sans-serif' }}
              >
                Book a demo
              </a>
              <a
                href="#"
                className="inline-flex items-center px-[20px] py-[12px] text-[16px] font-medium rounded-[32px] border transition-colors hover:bg-[#eef0f2]"
                style={{ background: 'transparent', color: '#051923', borderColor: '#051923', fontFamily: 'system-ui, sans-serif' }}
              >
                See pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full" style={{ background: '#000000' }}>
        <div className="mx-auto max-w-[1200px] px-6 py-16">
          <div className="flex flex-col md:flex-row gap-12 mb-12">
            <div className="md:w-1/4">
              <a href="/" className="text-xl font-bold text-[#ffffff] tracking-tight" style={{ fontFamily: 'system-ui, sans-serif' }}>
                8returns
              </a>
              <p className="mt-4 text-[14px] text-[#bfbfbf] leading-[1.54]" style={{ fontFamily: 'system-ui, sans-serif' }}>
                hello@8returns.com
              </p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="text-[#bfbfbf] hover:text-[#ffffff] transition-colors" aria-label="Twitter">𝕏</a>
                <a href="#" className="text-[#bfbfbf] hover:text-[#ffffff] transition-colors" aria-label="LinkedIn">in</a>
              </div>
            </div>
            <div className="flex-1 grid sm:grid-cols-3 gap-8">
              {footerColumns.map((col) => (
                <div key={col.heading}>
                  <h4 className="text-[14px] font-bold text-[#ffffff] mb-4" style={{ fontFamily: 'system-ui, sans-serif' }}>
                    {col.heading}
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="text-[14px] text-[#bfbfbf] hover:text-[#ffffff] transition-colors"
                          style={{ fontFamily: 'system-ui, sans-serif' }}
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-[#1e3039] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-[14px] text-[#bfbfbf]" style={{ fontFamily: 'system-ui, sans-serif' }}>EN</span>
              <span className="text-[14px] text-[#1e3039]">|</span>
              <span className="text-[14px] text-[#bfbfbf]" style={{ fontFamily: 'system-ui, sans-serif' }}>DE</span>
            </div>
            <p className="text-[14px] text-[#525252]" style={{ fontFamily: 'system-ui, sans-serif' }}>
              &copy; {new Date().getFullYear()} 8returns GmbH. All rights reserved.
            </p>
            <div className="flex gap-4 text-[12px] text-[#525252]" style={{ fontFamily: 'system-ui, sans-serif' }}>
              <a href="#" className="hover:text-[#bfbfbf] transition-colors">Terms of service</a>
              <a href="#" className="hover:text-[#bfbfbf] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#bfbfbf] transition-colors">Cookie settings</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
