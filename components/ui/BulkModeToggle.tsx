'use client'

import React from 'react'
import { Zap } from 'lucide-react'

interface BulkModeToggleProps {
  isBulkMode: boolean
  setIsBulkMode: (val: boolean) => void
  featureName?: string
}

// Bulk mode is free for everyone — no paywall, no Enterprise tier check.
// (Previously this gated bulk mode behind an Enterprise license and showed
// an upsell modal. Removed 10 Dec 2026: paywall removal.)
export default function BulkModeToggle({ isBulkMode, setIsBulkMode }: BulkModeToggleProps) {
  return (
    <button
      onClick={() => setIsBulkMode(!isBulkMode)}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${
        isBulkMode
          ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
          : 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-500/20'
      }`}
    >
      <Zap className={`w-4 h-4 ${isBulkMode ? 'text-yellow-300' : ''}`} />
      Bulk Mode
    </button>
  )
}
