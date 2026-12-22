'use client'

import React from 'react'

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="hover:text-foreground"
      onClick={() => window.dispatchEvent(new Event('wtk:open-cookie-settings'))}
    >
      Cookie settings
    </button>
  )
}
