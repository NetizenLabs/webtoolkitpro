import React from 'react'
import { Metadata } from 'next'
import Logo from '@/components/ui/Logo'
import { TOOL_COUNT } from '@/lib/constants'
import { Shield, Zap, Star, Code2, Info, CheckCircle2, AlertCircle } from 'lucide-react'

export const metadata: Metadata = {
 title: 'Brand Guidelines - WebToolkit Pro',
 description: 'Official visual identity and brand system for WebToolkit Pro.',
 alternates: {
 canonical: 'https://wtkpro.site/brand/',
 },
 robots: 'noindex, nofollow' // Internal document
}

export default function BrandGuidelines() {
 return (
 <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] py-20 px-6">
 <div className="max-w-4xl mx-auto">
 {/* Cover */}
 <div className="text-center mb-24 relative">
 <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent border border-border rounded-full text-[10px] font-bold text-foreground uppercase tracking-widest mb-8">
 Brand Guidelines v1.0
 </div>
 <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
 WebToolkit <span className=" from-[var(--foreground)] to-[var(--foreground)] ">Pro</span>
 <br />Brand System
 </h1>
 <p className="text-lg text-[var(--muted-foreground)] max-w-lg mx-auto leading-relaxed">
 The definitive reference for logo usage, colors, typography, and voice for the WebToolkit Pro ecosystem.
 </p>
 </div>

 {/* 01 Logo System */}
 <section className="mb-24">
 <div className="flex items-center gap-4 mb-12">
 <span className="px-3 py-1 bg-accent border border-border rounded text-[10px] font-bold text-foreground">01</span>
 <h2 className="text-2xl font-bold tracking-tight">Logo System</h2>
 <div className="flex-grow h-px bg-[var(--border)]"></div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
 <div className="bg-[var(--panel)] border border-[var(--border)] rounded-[10px] p-10 flex flex-col items-center justify-center gap-6">
 <span className="text-[10px] text-[var(--muted-foreground)] uppercase tracking-widest">Icon Mark</span>
 <div className="w-20 h-20 from-[var(--foreground)] to-[var(--foreground)] rounded-[10px] flex items-center justify-center ">
 <Logo iconOnly className="scale-150" />
 </div>
 </div>
 <div className="bg-[var(--panel)] border border-[var(--border)] rounded-[10px] p-10 flex flex-col items-center justify-center gap-6">
 <span className="text-[10px] text-[var(--muted-foreground)] uppercase tracking-widest">Full Wordmark</span>
 <Logo className="scale-125" />
 </div>
 </div>

 <div className="space-y-4">
 <div className="flex items-start gap-4 p-6 bg-[var(--panel)] border-l-4 border-border rounded-xl">
 <CheckCircle2 className="w-5 h-5 text-foreground shrink-0 mt-0.5" />
 <p className="text-sm text-[var(--muted-foreground)]"><strong className="text-white">Use the icon mark</strong> when space is limited (favicons, app icons, social avatars).</p>
 </div>
 <div className="flex items-start gap-4 p-6 bg-[var(--panel)] border-l-4 border-red-500 rounded-xl">
 <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
 <p className="text-sm text-[var(--muted-foreground)]"><strong className="text-white">Don&apos;t stretch or recolor</strong> the logo. Only use approved color variants.</p>
 </div>
 </div>
 </section>

 {/* 02 Color Palette */}
 <section className="mb-24">
 <div className="flex items-center gap-4 mb-12">
 <span className="px-3 py-1 bg-accent border border-border rounded text-[10px] font-bold text-foreground">02</span>
 <h2 className="text-2xl font-bold tracking-tight">Color Palette</h2>
 <div className="flex-grow h-px bg-[var(--border)]"></div>
 </div>

 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
 {[
 { name: 'Background', hex: '#08090A', role: 'Canvas' },
 { name: 'Panel', hex: '#0F1011', role: 'Cards/Nav' },
 { name: 'Text', hex: '#EDEDED', role: 'Foreground' },
 { name: 'Muted', hex: '#A1A1AA', role: 'Secondary text' },
 ].map(color => (
 <div key={color.hex} className="bg-[var(--panel)] border border-[var(--border)] rounded-[10px] overflow-hidden">
 <div className="h-20" style={{ backgroundColor: color.hex }}></div>
 <div className="p-4">
 <div className="text-xs font-bold mb-1">{color.name}</div>
 <div className="text-[10px] text-[var(--muted-foreground)] font-mono uppercase">{color.hex}</div>
 </div>
 </div>
 ))}
 </div>
 </section>

 {/* 03 Typography */}
 <section className="mb-24">
 <div className="flex items-center gap-4 mb-12">
 <span className="px-3 py-1 bg-accent border border-border rounded text-[10px] font-bold text-foreground">03</span>
 <h2 className="text-2xl font-bold tracking-tight">Typography</h2>
 <div className="flex-grow h-px bg-[var(--border)]"></div>
 </div>

 <div className="bg-[var(--panel)] border border-[var(--border)] rounded-[10px] p-12">
 <div className="text-6xl font-bold tracking-tighter mb-8 from-[var(--foreground)] to-[var(--foreground)] ">
 Build Faster.
 </div>
 <div className="font-mono text-foreground mb-6">INTER — PRIMARY UI FONT</div>
 <p className="text-[var(--muted-foreground)] leading-relaxed max-w-xl mb-12">
 WebToolkit Pro offers {TOOL_COUNT} free premium developer tools. Format JSON, generate passwords, encode data, and master SEO — all in one place.
 </p>
 <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-[var(--border)]">
 <div>
 <div className="text-4xl font-bold mb-2">H1</div>
 <div className="text-[10px] text-[var(--muted-foreground)] font-mono">40px / 700</div>
 </div>
 <div>
 <div className="text-3xl font-bold mb-2">H2</div>
 <div className="text-[10px] text-[var(--muted-foreground)] font-mono">30px / 700</div>
 </div>
 <div>
 <div className="text-xl font-semibold mb-2">Body</div>
 <div className="text-[10px] text-[var(--muted-foreground)] font-mono">16px / 400</div>
 </div>
 </div>
 </div>
 </section>

 {/* Footer */}
 <footer className="text-center pt-12 border-t border-[var(--border)] text-[var(--muted-foreground)] font-mono text-xs">
 <p>WebToolkit Pro Brand Guidelines — wtkpro.site — 2026</p>
 </footer>
 </div>
 </div>
 )
}
