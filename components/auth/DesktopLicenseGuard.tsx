'use client'

import React from 'react'

// Paywall removed 10 Dec 2026: this guard used to show a license-key lock
// screen in the Tauri desktop app for unlicensed machines. It now always
// renders its children — nothing is gated behind a license on web or desktop.
export default function DesktopLicenseGuard({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
