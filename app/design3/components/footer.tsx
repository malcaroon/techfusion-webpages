const footerLinks: Record<string, string[]> = {
  Product: ['Intelligence', 'Lead Generation', 'Multichannel Engagement', 'Deliverability', 'Integrations', 'Pricing'],
  'Why us': ['Customers', 'Competitor Comparison', 'Partner Program', 'About us', 'Manifesto'],
  Solutions: ['Sellers', 'Sales Leaders', 'Founders', 'RevOps', 'Marketers'],
  Resources: ['Blog', 'University', 'GTM Skills Library', 'Wall of Love', 'Help Center'],
}

export default function Footer() {
  return (
    <footer className="bg-midnight-ink w-full border-t border-canvas-white/10">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold text-canvas-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-ash hover:text-canvas-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-canvas-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-lg font-bold text-canvas-white tracking-tight">
            amplemarket
          </span>
          <p className="text-sm text-muted-ash">
            &copy; 2026 Amplemarket. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
