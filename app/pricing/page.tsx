import React from 'react';
import type { Metadata } from 'next';
import { Lock, CheckCircle2, ShieldCheck, FileKey, Scale } from 'lucide-react';
import { TOOL_COUNT } from '@/lib/constants';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';

export const metadata: Metadata = {
  title: 'Pricing — Everything Free | WebToolkit Pro',
  description: `All ${TOOL_COUNT} developer tools on WebToolkit Pro are free — no signup, no upload, no payment, nothing gated. Every tool runs client-side in your browser, free forever.`,
  alternates: {
    canonical: 'https://wtkpro.site/pricing/',
  },
  openGraph: {
    title: 'Pricing — Everything Free | WebToolkit Pro',
    description: `All ${TOOL_COUNT} developer tools are free forever. No signup, no upload, no payment — just open a tool and use it.`,
    url: 'https://wtkpro.site/pricing/',
    type: 'website',
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "WebToolkit Pro",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Any",
  "description": `All ${TOOL_COUNT} developer tools free — no signup, no upload, no payment. Every tool runs client-side in your browser.`,
  "url": "https://wtkpro.site/",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "url": "https://wtkpro.site/pricing/"
  }
};

export default function PricingPage() {
  return (
    <main className="min-h-screen pt-24 pb-20 relative overflow-hidden">
      <BreadcrumbSchema name="Pricing" slug="pricing" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#00D4B4]/10 dark:bg-[#00D4B4]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-[#0094FF]/10 dark:bg-[#0094FF]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-[#00D4B4] text-xs font-bold uppercase tracking-widest mb-6">
            <ShieldCheck className="w-4 h-4" /> Free forever — no account needed
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-foreground">
            Everything free. No paywall.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Every one of WebToolkit Pro&apos;s {TOOL_COUNT} developer tools is free forever. No signup, no upload, no payment, nothing gated. Open a tool and use it — your data never leaves your browser.
          </p>
        </div>

        {/* Value Proposition — free, client-side features */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <div className="card-premium p-8 rounded-2xl border-l-4 border-l-rose-500">
            <Lock className="w-8 h-8 text-rose-500 mb-4" />
            <h3 className="text-lg font-bold mb-3 text-foreground">Zero Cloud Leakage</h3>
            <p className="text-sm text-muted-foreground">
              Browser extensions and online JSON formatters are notorious for leaking proprietary DB strings and JWT tokens. Every WebToolkit Pro tool processes everything 100% locally in your browser. Your data never hits a server.
            </p>
          </div>

          <div className="card-premium p-8 rounded-2xl border-l-4 border-l-blue-500">
            <FileKey className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-lg font-bold mb-3 text-foreground">Auditable, Locally</h3>
            <p className="text-sm text-muted-foreground">
              Because every tool runs client-side, there is no server copy of your work to chase down in an audit. Hashing, encoding and token work happens on your machine, and stays on your machine.
            </p>
          </div>

          <div className="card-premium p-8 rounded-2xl border-l-4 border-l-[#00D4B4]">
            <Scale className="w-8 h-8 text-[#00D4B4] mb-4" />
            <h3 className="text-lg font-bold mb-3 text-foreground">PII &amp; Data Scrubbing</h3>
            <p className="text-sm text-muted-foreground">
              Scrub and analyze sensitive data — payroll CSVs, server logs, tokens — with free tools like the Severance Calculator and CSV utilities, right in your browser. Nothing is uploaded, so nothing leaks.
            </p>
          </div>
        </div>

        {/* The only tier: Free */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="card-premium p-8 rounded-3xl flex flex-col relative overflow-hidden border border-border">
            <div className="mb-8">
              <h3 className="text-2xl font-black text-foreground mb-2">Free</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-black text-foreground">$0</span>
                <span className="text-muted-foreground font-medium">/ forever</span>
              </div>
              <p className="text-sm text-muted-foreground">
                For everyone — solo developers, students, teams, and open-source contributors. All {TOOL_COUNT} tools, no exceptions.
              </p>
            </div>

            <ul className="space-y-4 mb-10 flex-1">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-gray-400 shrink-0" />
                Access all {TOOL_COUNT} browser tools
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-gray-400 shrink-0" />
                Client-side execution — nothing uploaded
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-gray-400 shrink-0" />
                No signup, no account, no payment
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-gray-400 shrink-0" />
                Community support
              </li>
            </ul>

            <a
              href="/tools/"
              className="w-full py-3.5 rounded-xl text-center font-bold bg-white/5 hover:bg-white/10 text-foreground transition-all shadow-sm border border-white/10"
            >
              Start Formatting
            </a>
          </div>
        </div>

        {/* Closing note */}
        <div className="max-w-2xl mx-auto text-center border-t border-border pt-8">
          <p className="text-sm text-muted-foreground leading-relaxed">
            There is nothing to buy. Every tool listed on this site is free, and it stays free.
          </p>
        </div>

      </div>
    </main>
  );
}
