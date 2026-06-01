const footerLinks = [
  {
    heading: 'Tools',
    links: ['Map Maker', 'AI Map Maker', 'Travel Map Maker', 'Map Templates', 'Custom Map Templates', 'Animated Maps', 'Printable Maps', 'Maps for Notion', 'Event maps', 'Travel Recap 2025'],
  },
  {
    heading: 'Use Cases',
    links: ['Communities', 'Tourism', 'Real Estate', 'Media Teams', 'Nonprofits', 'Startups & Ecosystems', 'Weddings', 'Store Locator'],
  },
  {
    heading: 'Company',
    links: ['About', 'Pricing', "What's new", 'Help & Docs', 'Terms & Privacy', 'Features', 'Blog'],
  },
  {
    heading: 'Community',
    links: ['Feature requests', 'On a Walk', 'Ambassador Program', 'Affiliate Program', 'Instagram', 'YouTube', 'Gift Shop'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-white w-full border-t border-[#EBEBED]">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {footerLinks.map((group) => (
            <div key={group.heading}>
              <h4 className="text-xs font-semibold text-[#1B1917] uppercase tracking-wider mb-4">
                {group.heading}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#9894A8] hover:text-[#1B1917] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-[#EBEBED] flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="/" className="text-lg font-bold text-[#1B1917]">
            PamPam
          </a>
          <p className="text-xs text-[#9894A8]">
            &copy; {new Date().getFullYear()} PamPam. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
