'use client'

import { useState } from 'react'

const navLinks = ['Plans', 'Why Us', 'About', 'Customers', 'Examples']

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-canvas-creme/95 backdrop-blur border-b border-border-ash">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-3">
        <a href="/" className="font-recoleta text-2xl text-midnight-ink leading-none tracking-[-0.028em]">
          Hatch
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="px-5 py-[7px] text-body-sm text-muted-slate font-lota-grotes-que-alt hover:text-midnight-ink transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden sm:inline-flex items-center px-[28.8px] py-[9.6px] text-body-sm font-lota-grotes-que-alt font-bold text-midnight-ink bg-surface-white border border-deep-violet rounded-[--radius-buttons] hover:bg-mint-accent transition-colors"
          >
            See Pricing
          </a>
          <a
            href="#"
            className="inline-flex items-center px-[28.8px] py-[9.6px] text-body-sm font-lota-grotes-que-alt font-bold text-midnight-ink bg-mint-accent border border-deep-violet rounded-[--radius-buttons] hover:brightness-95 transition-all"
          >
            Book a Call
          </a>
          <button
            className="md:hidden p-2 text-midnight-ink"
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
        <div className="md:hidden border-t border-border-ash bg-surface-white">
          <div className="px-6 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="py-2 text-body-sm text-muted-slate font-lota-grotes-que-alt"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
