'use client'

import React, { useState } from 'react'
import { Info, Search, Zap, Code, HelpCircle, Check, Copy } from 'lucide-react'

export default function RegexExplainer() {
 const [regex, setRegex] = useState('^([a-zA-Z0-9._%-]+)@([a-zA-Z0-9.-]+)\\.([a-zA-Z]{2,6})$')
 const [explanation, setExplanation] = useState<string[]>([])

 const explainRegex = () => {
 const parts: string[] = []
 
 if (regex.startsWith('^')) parts.push('**^**: Matches the beginning of the string.')
 if (regex.endsWith('$')) parts.push('**$**: Matches the end of the string.')
 
 if (regex.includes('[a-zA-Z0-9._%-]')) parts.push('**[a-zA-Z0-9._%-]**: Matches any letter (a-z, A-Z), digit (0-9), dot, underscore, percent, or hyphen.')
 if (regex.includes('+')) parts.push('**+**: Quantifier — Matches between one and unlimited times.')
 if (regex.includes('@')) parts.push('**@**: Matches the "@" character literally.')
 if (regex.includes('\\.')) parts.push('**\\.**: Matches the "." character literally (escaped).')
 if (regex.includes('{2,6}')) parts.push('**{2,6}**: Quantifier — Matches between 2 and 6 times.')
 
 if (parts.length === 0) {
 parts.push('No common patterns detected. This is a custom literal or complex expression.')
 }
 
 setExplanation(parts)
 }

 return (
 <div className="space-y-8">
 <div className="bg-white/80 dark:bg-[var(--background)]/80 backdrop-blur-xl border border-gray-100 dark:border-[var(--border)] rounded-[10px] p-10 dark:shadow-none group focus-within:border-border focus-within:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-500">
 <div className="space-y-6">
 <div className="flex justify-between items-center px-1">
 <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest drop- group-focus-within:text-foreground transition-colors">Regex Pattern</label>
 <HelpCircle className="w-4 h-4 text-gray-300 group-hover:text-foreground transition-colors" />
 </div>
 <div className="relative group/input">
 <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-lg group-focus-within/input:text-foreground transition-colors duration-300">/</div>
 <input 
 type="text"
 value={regex}
 onChange={(e) => setRegex(e.target.value)}
 className="w-full pl-10 pr-10 py-6 bg-gray-50/50 dark:bg-[var(--panel)] border-2 border-transparent rounded-[10px] text-sm font-mono dark:text-foreground outline-none focus:border-border focus:bg-white dark:focus:bg-[var(--background)] transition-all duration-300 focus:"
 />
 <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-lg group-focus-within/input:text-foreground transition-colors duration-300">/g</div>
 </div>
 
 <button 
 onClick={explainRegex}
 className="w-full py-5 text-white rounded-[10px] font-semibold hover:scale-[1.02] transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] active:scale-95 uppercase tracking-widest text-xs flex items-center justify-center gap-3"
 >
 <Search className="w-4 h-4 drop-" /> Explain Pattern
 </button>
 </div>
 </div>

 {explanation.length > 0 && (
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in- duration-500">
 <div className="bg-[var(--background)] border border-[var(--border)] rounded-[2.5rem] p-10">
 <h4 className="text-[10px] font-bold text-[var(--foreground)] uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
 <Code className="w-4 h-4" /> Semantic Breakdown
 </h4>
 <div className="space-y-4">
 {explanation.map((line, i) => (
 <div key={i} className="flex gap-4 items-start group">
 <div className="w-1.5 h-1.5 bg-[var(--foreground)] rounded-full mt-1.5 shrink-0 group-hover:scale-150 transition-all" />
 <p className="text-sm text-slate-300 leading-relaxed font-medium" dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<span class="text-white font-semibold">$1</span>') }} />
 </div>
 ))}
 </div>
 </div>

 <div className="space-y-6">
 <div className="p-8 bg-accent dark:bg-accent border border-border dark:border-border rounded-[10px]">
 <div className="flex items-center gap-4 mb-4">
 <Zap className="w-6 h-6 text-foreground" />
 <h5 className="text-sm font-bold text-foreground dark:text-foreground tracking-tight uppercase">Quick Reference</h5>
 </div>
 <div className="grid grid-cols-2 gap-4 text-[10px] font-semibold uppercase tracking-widest">
 <div className="p-3 bg-white/50 dark:bg-white/5 rounded-xl border border-border dark:border-border text-foreground">. Any Char</div>
 <div className="p-3 bg-white/50 dark:bg-white/5 rounded-xl border border-border dark:border-border text-foreground">\d Digit</div>
 <div className="p-3 bg-white/50 dark:bg-white/5 rounded-xl border border-border dark:border-border text-foreground">\w Word</div>
 <div className="p-3 bg-white/50 dark:bg-white/5 rounded-xl border border-border dark:border-border text-foreground">\s Space</div>
 </div>
 </div>

 <div className="p-8 bg-amber-50 dark:bg-amber-900/5 border border-amber-100 dark:border-amber-900/20 rounded-[10px]">
 <div className="flex items-start gap-4">
 <Info className="w-6 h-6 text-amber-500 shrink-0" />
 <p className="text-xs text-amber-800/70 dark:text-amber-500/70 leading-relaxed font-medium">
 Regular expressions are powerful but can be cryptic. This tool helps demystify the pattern logic so you can debug and optimize your matches more effectively.
 </p>
 </div>
 </div>
 </div>
 </div>
 )}
 </div>
 )
}
