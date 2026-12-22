import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Offline | WebToolkit Pro',
  robots: { index: false, follow: false },
}

export default function OfflinePage() {
  return (
    <div className="max-w-[640px] mx-auto px-6 py-20">
      <h1 className="text-3xl font-semibold tracking-[-0.03em] mb-3">You are offline</h1>
      <p className="text-[15px] leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
        This page was not cached. Tools you have already opened keep working
        offline; reconnect and reload to reach the rest of the directory.
      </p>
      <p className="mt-6">
        <a href="/tools/" className="btn-primary min-h-11 px-5">Browse tools</a>
      </p>
    </div>
  )
}
