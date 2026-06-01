'use client'

import { useState } from 'react'

const navItems = [
  {
    label: 'Tools',
    items: ['Map Maker', 'AI Map Maker', 'Travel Map Maker', 'Map Templates', 'Animated Maps'],
  },
  {
    label: 'Use Cases',
    items: ['Communities', 'Tourism', 'Real Estate', 'Media Teams', 'Weddings', 'Store Locator'],
  },
  {
    label: 'Company',
    items: ['About', 'Pricing', 'What\'s new', 'Blog', 'Help & Docs'],
  },
  {
    label: 'Community',
    items: ['Feature requests', 'Ambassador Program', 'Affiliate Program', 'Instagram'],
  },
]

export default function Navbar() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-[#EBEBED]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-3">
        <a href="/" className="text-xl font-bold text-[#1B1917] tracking-tight">
          PamPam
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item, i) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpen(i)}
              onMouseLeave={() => setOpen(null)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-sm text-[#1B1917]/70 hover:text-[#1B1917] rounded-lg hover:bg-[#F5F5F3] transition-colors">
                {item.label}
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="mt-0.5">
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {open === i && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-[#EBEBED] py-2 z-50">
                  {item.items.map((sub) => (
                    <a
                      key={sub}
                      href="#"
                      className="block px-4 py-2 text-sm text-[#1B1917]/70 hover:text-[#1B1917] hover:bg-[#F5F5F3] transition-colors"
                    >
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href="#" className="text-sm text-[#1B1917]/70 hover:text-[#1B1917] transition-colors hidden sm:inline">
            Sign in
          </a>
          <a
            href="#"
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white rounded-lg"
            style={{ background: 'linear-gradient(180deg, #7054FE, #5237FE)' }}
          >
            Start for free
          </a>
        </div>
      </div>
    </header>
  )
}
