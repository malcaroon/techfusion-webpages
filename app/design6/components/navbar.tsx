'use client'

import { useState } from 'react'

const navGroups = [
  {
    label: 'Platform',
    items: ['Returns Portal', 'Logistics', 'Return Policy', 'Exchanges', 'Store Credit', 'Insights'],
  },
  {
    label: 'Resources',
    items: ['Blog', 'Customer Stories', 'Partner Directory', 'Documentation'],
  },
  {
    label: 'Company',
    items: ['About Us', 'Careers', 'Contact', 'Press'],
  },
]

const flatLinks = ['Pricing', 'Integrations']

export default function Navbar() {
  const [open, setOpen] = useState<number | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full" style={{ background: 'linear-gradient(135deg, rgb(5, 25, 35) 0%, rgb(10, 42, 56) 100%)' }}>
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
        <a href="/" className="text-xl font-bold tracking-tight text-[#ffffff]">
          8returns
        </a>

        <nav className="hidden md:flex items-center gap-0">
          {navGroups.map((group, i) => (
            <div
              key={group.label}
              className="relative"
              onMouseEnter={() => setOpen(i)}
              onMouseLeave={() => setOpen(null)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-[14px] text-[#ffffff]/80 hover:text-[#ffffff] transition-colors" style={{ fontFamily: 'system-ui, sans-serif' }}>
                {group.label}
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {open === i && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-[#ffffff] rounded-[16px] shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)] py-2 z-50">
                  {group.items.map((sub) => (
                    <a
                      key={sub}
                      href="#"
                      className="block px-4 py-2 text-[14px] text-[#525252] hover:text-[#051923] hover:bg-[#eef0f2] transition-colors"
                      style={{ fontFamily: 'system-ui, sans-serif' }}
                    >
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          {flatLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="px-3 py-2 text-[14px] text-[#ffffff]/80 hover:text-[#ffffff] transition-colors"
              style={{ fontFamily: 'system-ui, sans-serif' }}
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="text-[14px] text-[#ffffff]/80 hover:text-[#ffffff] transition-colors hidden sm:inline"
            style={{ fontFamily: 'system-ui, sans-serif' }}
          >
            Log in
          </a>
          <a
            href="#"
            className="inline-flex items-center px-[20px] py-[12px] text-[14px] font-bold rounded-[32px] transition-all hover:brightness-95"
            style={{ background: '#cfff69', color: '#051923', fontFamily: 'system-ui, sans-serif' }}
          >
            Book a demo
          </a>
          <button
            className="md:hidden p-2 text-[#ffffff]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#1e3039] bg-[#051923]">
          <div className="px-6 py-4 flex flex-col gap-2">
            {navGroups.map((group) => (
              <div key={group.label}>
                <p className="text-[14px] font-bold text-[#ffffff]/60 uppercase tracking-wider mb-2 mt-3 first:mt-0">{group.label}</p>
                {group.items.map((sub) => (
                  <a key={sub} href="#" className="block py-1.5 text-[14px] text-[#ffffff]/80">{sub}</a>
                ))}
              </div>
            ))}
            {flatLinks.map((link) => (
              <a key={link} href="#" className="block py-1.5 text-[14px] text-[#ffffff]/80">{link}</a>
            ))}
            <a href="#" className="block py-1.5 text-[14px] text-[#ffffff]/80">Log in</a>
          </div>
        </div>
      )}
    </header>
  )
}
