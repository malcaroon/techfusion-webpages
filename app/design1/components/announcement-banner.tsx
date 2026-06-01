'use client'

import { useState } from 'react'

export default function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className="bg-electric-lime text-near-black w-full">
      <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-2 px-6 py-3 text-sm">
        <span className="text-sm leading-none">
          Focus on your next breakthrough. We&apos;ll handle the shadow work.
        </span>
        <a href="#" className="text-sm underline underline-offset-2 leading-none">
          Learn more
        </a>
        <button
          onClick={() => setDismissed(true)}
          className="ml-auto text-sm leading-none"
          aria-label="Dismiss"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
