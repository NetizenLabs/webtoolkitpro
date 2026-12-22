'use client'

import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import Logo from './Logo'

const NAV = [
  { name: 'Tools', href: '/tools/' },
  { name: 'Guides', href: '/guides/' },
  { name: 'Blog', href: '/blog/' },
  { name: 'Pricing', href: '/pricing/' },
  { name: 'About', href: '/about/' },
  { name: 'Contact', href: '/contact/' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <header className="sticky top-0 z-[100] border-b border-[var(--border)] bg-background/90 backdrop-blur">
      <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center gap-7">
        <a href="/" className="shrink-0 rounded-md" aria-label="WebToolkit Pro home">
          <Logo />
        </a>
        <nav className="hidden md:flex items-center gap-5 text-[13.5px] text-muted-foreground" aria-label="Main">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
              {l.name}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a href="/tools/" className="btn min-h-10 hidden sm:inline-flex">
            Search <span className="kbd ml-1">Ctrl K</span>
          </a>
          <a href="/submit-tool/" className="btn-primary min-h-10 hidden lg:inline-flex">Submit tool</a>
          <button
            type="button"
            className="btn min-h-10 px-2.5 hidden sm:inline-flex"
            aria-label="Keyboard shortcuts"
            title="Keyboard shortcuts (?)"
            onClick={() => window.dispatchEvent(new Event('wtk:open-shortcuts'))}
          >
            ?
          </button>
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-muted-foreground hover:text-foreground"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <nav className="md:hidden border-t border-[var(--border)] px-6 py-3 flex flex-col" aria-label="Mobile">
          {[...NAV, { name: 'Submit tool', href: '/submit-tool/' }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center min-h-11 text-[15px] text-foreground border-b border-[var(--border)] last:border-0"
            >
              {l.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
