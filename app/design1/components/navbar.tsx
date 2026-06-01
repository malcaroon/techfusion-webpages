export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-warm-cream border-b border-stone">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
        <div className="flex items-center gap-10">
          <span className="text-lg font-medium text-near-black tracking-tight">
            perk+
          </span>
          <div className="hidden md:flex items-center gap-6 text-base text-near-black">
            <a href="#" className="hover:opacity-70 transition-opacity">Product</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Solutions</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Pricing</a>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden md:inline-flex items-center px-4 py-3 text-base text-near-black bg-transparent border border-near-black rounded-[26px] hover:bg-near-black/5 transition-colors">
            Book a demo
          </button>
          <button className="inline-flex items-center px-4 py-3 text-base text-near-black bg-electric-lime border border-near-black rounded-[26px] hover:brightness-95 transition-all">
            Get started
          </button>
          <button className="md:hidden ml-2 text-near-black" aria-label="Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
