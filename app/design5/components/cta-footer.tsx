const footerLinks = [
  { heading: 'Product', links: ['Plans', 'Why Us', 'Examples'] },
  { heading: 'Company', links: ['About', 'Customers', 'Blog'] },
  { heading: 'Support', links: ['Help Center', 'Contact', 'Status'] },
]

export default function CTAFooter() {
  return (
    <>
      <section className="w-full">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <div className="bg-surface-white rounded-[--radius-heroelement] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-recoleta text-heading-lg md:text-display text-midnight-ink">
                Let&apos;s Chat!
              </h2>
              <p className="text-body md:text-subheading font-lota-grotes-que-alt text-charcoal-text mt-4 max-w-lg">
                Ready to turn your recordings into a content engine? Book a call with our team.
              </p>
            </div>
            <div className="flex gap-4 shrink-0">
              <a
                href="#"
                className="inline-flex items-center px-[28.8px] py-[9.6px] text-body font-lota-grotes-que-alt font-bold text-midnight-ink bg-mint-accent border border-deep-violet rounded-[--radius-buttons] hover:brightness-95 transition-all"
              >
                Book A Call
              </a>
              <a
                href="#"
                className="inline-flex items-center px-[28.8px] py-[9.6px] text-body font-lota-grotes-que-alt font-bold text-midnight-ink bg-surface-white border border-deep-violet rounded-[--radius-buttons] hover:bg-mint-accent/20 transition-colors"
              >
                See Plans
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full bg-midnight-ink">
        <div className="mx-auto max-w-[1200px] px-6 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <a href="/" className="font-recoleta text-2xl text-surface-white leading-none tracking-[-0.028em]">
                Hatch
              </a>
              <p className="mt-4 text-body-sm font-lota-grotes-que-alt text-border-ash max-w-xs">
                Your Video Agency of Record. Every Format. Every Platform.
              </p>
            </div>
            {footerLinks.map((group) => (
              <div key={group.heading}>
                <h4 className="text-body-sm font-lota-grotes-que-alt font-bold text-surface-white uppercase tracking-wider mb-4">
                  {group.heading}
                </h4>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-body-sm font-lota-grotes-que-alt text-border-ash hover:text-surface-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-8 border-t border-muted-slate flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-body-sm font-lota-grotes-que-alt text-muted-slate">
              &copy; {new Date().getFullYear()} Hatch. All rights reserved.
            </p>
            <div className="flex gap-4">
              {['LinkedIn', 'YouTube', 'Spotify'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-body-sm font-lota-grotes-que-alt text-border-ash hover:text-surface-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
