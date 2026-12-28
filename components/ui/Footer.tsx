import React from 'react'
import Link from '@/components/ui/NativeLink'
import Logo from './Logo'
import CookieSettingsButton from './CookieSettingsButton'

const COLUMNS: { title: string; links: { name: string; href: string; external?: boolean }[] }[] = [
  {
    title: 'Popular tools',
    links: [
      { name: 'Robots.txt Validator', href: '/tools/robots-txt-toolkit/' },
      { name: '.htaccess Tester', href: '/tools/htaccess-generator/' },
      { name: 'Favicon Generator', href: '/tools/favicon-generator/' },
      { name: 'PX to REM Converter', href: '/tools/px-rem-converter/' },
      { name: 'Base64 Encoder & Decoder', href: '/tools/base64-encoder-decoder/' },
      { name: 'Diff Checker', href: '/tools/diff-checker/' },
    ],
  },
  {
    title: 'More tools',
    links: [
      { name: 'Cron Expression Generator', href: '/tools/cron-generator/' },
      { name: 'Redirect Checker', href: '/tools/redirect-checker/' },
      { name: 'JSON-LD Schema Generator', href: '/tools/schema-markup-generator/' },
      { name: 'CSV to JSON Converter', href: '/tools/csv-json-xml-converter/' },
      { name: 'JSON Formatter', href: '/tools/json-formatter/' },
      { name: 'All tools', href: '/tools/' },
    ],
  },
  {
    title: 'Categories',
    links: [
      { name: 'Developer Tools', href: '/tools/hub/developer-tools/' },
      { name: 'SEO Tools', href: '/tools/hub/seo-tools/' },
      { name: 'Design Tools', href: '/tools/hub/design-tools/' },
      { name: 'Generators', href: '/tools/hub/generators/' },
      { name: 'Network & Performance', href: '/tools/hub/network-performance/' },
      { name: 'Content Utilities', href: '/tools/hub/content-utilities/' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { name: 'JSON Guide', href: '/guides/json/' },
      { name: 'SEO Guide', href: '/guides/seo/' },
      { name: 'Cron Guide', href: '/guides/cron/' },
      { name: 'Favicon Guide', href: '/guides/favicon/' },
      { name: '.htaccess Guide', href: '/guides/htaccess/' },
      { name: 'Diff Guide', href: '/guides/diff/' },
      { name: 'All guides', href: '/guides/' },
    ],
  },
  {
    title: 'Site',
    links: [
      { name: 'About', href: '/about/' },
      { name: 'Blog', href: '/blog/' },
      { name: 'Pricing', href: '/pricing/' },
      { name: 'Contact', href: '/contact/' },
      { name: 'Privacy', href: '/privacy/' },
      { name: 'Terms', href: '/terms/' },
      { name: 'Sitemap', href: '/sitemap.xml' },
    ],
  },
  {
    title: 'Netizen Labs',
    links: [
      { name: 'TradeConvert', href: 'https://tradeconvert.pro', external: true },
      { name: 'Route & Rucksack', href: 'https://routeandrucksack.site', external: true },
      { name: 'Small Space Sorted', href: 'https://www.smallspacesorted.site', external: true },
      { name: 'StudyNova', href: 'https://getstudynova.online', external: true },
      { name: 'Severance Calculator', href: 'https://severancecalculator.xyz', external: true },
      { name: 'Tax For Freelancers', href: 'https://taxforfreelancers.online', external: true },
      { name: 'Abu Sufyan', href: 'https://abusufyan.xyz', external: true },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] mt-6">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-8 gap-8">
          <div className="col-span-2">
            <Link href="/" aria-label="WebToolkit Pro home" className="inline-block rounded-md">
              <Logo />
            </Link>
            <p className="text-[13px] text-muted-foreground mt-4 max-w-[300px] leading-relaxed">
              Developer tools that run in your browser. No account, no uploads.
            </p>
            <p className="text-[13px] text-muted-foreground mt-3">
              Built by <a href="/author/" className="text-foreground hover:underline">Abu Sufyan</a>, Netizen Labs.
            </p>
            <div className="mt-5">
              <p className="text-[11px] uppercase tracking-[0.07em] text-muted-foreground mb-2">Featured on</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  ['HuntScreens', 'https://huntscreens.com/en/products/webtoolkitpro'],
                  ['LiftOff', 'https://lift-off.sh/p/webtoolkit-pro'],
                  ['Findly.tools', 'https://findly.tools/webtoolkit-pro?utm_source=webtoolkit-pro'],
                  ['Launchpadly', 'https://launchpadly.co/startup/webtoolkit-pro'],
                ].map(([name, href]) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--panel)] px-2.5 py-1 text-[12px] text-muted-foreground hover:text-foreground hover:border-[var(--border-strong)]">{name}</a>
                ))}
              </div>
            </div>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-[13px] font-medium text-foreground mb-3">{col.title}</h3>
              <ul className="space-y-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="block py-[3px] text-[13px] text-muted-foreground hover:text-foreground">
                        {l.name}
                      </a>
                    ) : (
                      <Link href={l.href} className="block py-[3px] text-[13px] text-muted-foreground hover:text-foreground">
                        {l.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-8 mt-10 border-t border-[var(--border)] text-[12px] text-muted-foreground">
          <span>© {new Date().getFullYear()} WebToolkit Pro</span>
          <a href="/privacy/" className="hover:text-foreground">Privacy</a>
          <a href="/terms/" className="hover:text-foreground">Terms</a>
          <a href="/disclaimer/" className="hover:text-foreground">Disclaimer</a>
          <CookieSettingsButton />
          <a href="/feed.xml" className="hover:text-foreground">RSS</a>
          <a href="https://github.com/NetizenLabs/webtoolkitpro" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">GitHub</a>
          <a href="mailto:hello@wtkpro.site" className="hover:text-foreground">hello@wtkpro.site</a>
        </div>
      </div>
    </footer>
  )
}
