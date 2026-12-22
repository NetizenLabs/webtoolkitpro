'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Link from '@/components/ui/NativeLink'

/**
 * Cookie consent (v2, 2026-12-22). Equal-weight Accept/Decline, no dark
 * pattern, choice stored in localStorage and applied to Google consent
 * mode. Reopenable from the footer via the wtk:open-cookie-settings event.
 */
export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  const updateConsent = useCallback((isAccepted: boolean) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('consent', 'update', {
        ad_storage: isAccepted ? 'granted' : 'denied',
        ad_user_data: isAccepted ? 'granted' : 'denied',
        ad_personalization: isAccepted ? 'granted' : 'denied',
        analytics_storage: isAccepted ? 'granted' : 'denied',
      })
    }
  }, [])

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    let timer: ReturnType<typeof setTimeout> | undefined
    if (!consent) {
      timer = setTimeout(() => setVisible(true), 800)
    } else {
      updateConsent(consent === 'accepted')
    }
    const reopen = () => setVisible(true)
    window.addEventListener('wtk:open-cookie-settings', reopen)
    return () => {
      if (timer) clearTimeout(timer)
      window.removeEventListener('wtk:open-cookie-settings', reopen)
    }
  }, [updateConsent])

  const choose = (accepted: boolean) => {
    localStorage.setItem('cookie-consent', accepted ? 'accepted' : 'declined')
    updateConsent(accepted)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:max-w-sm z-[200] rounded-[10px] p-5"
      style={{ background: 'var(--panel)', border: '1px solid var(--border-strong)' }}
    >
      <h2 className="text-sm font-semibold m-0 mb-2">Cookies</h2>
      <p className="text-[13px] leading-relaxed m-0 mb-4" style={{ color: 'var(--muted-foreground)' }}>
        Tools run locally either way. Cookies only cover analytics and ads.
        Read the{' '}
        <Link href="/privacy/" className="underline" style={{ color: 'var(--foreground)' }}>
          Privacy Policy
        </Link>
        .
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={() => choose(false)} className="btn flex-1 min-h-11">
          Decline
        </button>
        <button type="button" onClick={() => choose(true)} className="btn-primary flex-1 min-h-11">
          Accept
        </button>
      </div>
    </div>
  )
}
