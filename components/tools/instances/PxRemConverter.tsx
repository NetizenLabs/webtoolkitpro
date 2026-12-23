'use client'

import React, { useState, useEffect } from 'react'
import { Ruler, ArrowRightLeft } from 'lucide-react'

export default function PxRemConverter() {
 const [baseSize, setBaseSize] = useState(16)
 const [pxValue, setPxValue] = useState<string>('16')
 const [remValue, setRemValue] = useState<string>('1')

 const handlePxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
 const val = e.target.value
 setPxValue(val)
 const parsed = parseFloat(val)
 if (!isNaN(parsed) && baseSize > 0) {
 setRemValue((parsed / baseSize).toString())
 } else {
 setRemValue('')
 }
 }

 const handleRemChange = (e: React.ChangeEvent<HTMLInputElement>) => {
 const val = e.target.value
 setRemValue(val)
 const parsed = parseFloat(val)
 if (!isNaN(parsed) && baseSize > 0) {
 setPxValue((parsed * baseSize).toString())
 } else {
 setPxValue('')
 }
 }

 useEffect(() => {
 // Recalculate when base size changes
 const parsedPx = parseFloat(pxValue)
 if (!isNaN(parsedPx) && baseSize > 0) {
 setRemValue((parsedPx / baseSize).toString())
 }
 // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [baseSize])

 return (
 <div className="max-w-3xl mx-auto space-y-8">
 <div className="bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-[10px] p-8 ">
 <div className="flex items-center gap-3 mb-8">
 <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-foreground dark:text-[var(--foreground)]">
 <Ruler className="w-5 h-5" />
 </div>
 <p className="text-sm font-semibold uppercase tracking-widest text-gray-900 dark:text-white">CSS Unit Converter (PX ↔ REM)</p>
 </div>

 <div className="mb-8 p-4 bg-gray-50 dark:bg-[var(--background)] rounded-[10px] border border-transparent focus-within:border-border transition-colors">
 <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 block mb-2">Base Font Size (Root 1rem)</label>
 <div className="flex items-center gap-2">
 <input 
 type="number" 
 value={baseSize}
 onChange={(e) => setBaseSize(Number(e.target.value) || 16)}
 className="w-24 p-2 bg-transparent text-xl font-bold outline-none dark:text-white"
 />
 <span className="text-gray-500 font-bold">px</span>
 </div>
 </div>

 <div className="flex flex-col md:flex-row items-center gap-6">
 <div className="flex-1 w-full">
 <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 block mb-2 px-2">Pixels (PX)</label>
 <div className="relative group">
 <input 
 type="number" 
 value={pxValue}
 onChange={handlePxChange}
 className="w-full p-6 bg-white dark:bg-[var(--panel)] border-2 border-gray-100 dark:border-[var(--border)] rounded-[10px] text-3xl font-semibold outline-none focus:border-border dark:focus:border-border focus:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300 text-center dark:text-white"
 />
 <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 font-bold group-focus-within:text-foreground transition-colors">px</span>
 </div>
 </div>

 <div className="w-12 h-12 rounded-full flex items-center justify-center text-foreground shrink-0 border border-border mt-6 md:mt-0 transition-transform duration-300 hover:rotate-180">
 <ArrowRightLeft className="w-5 h-5" />
 </div>

 <div className="flex-1 w-full">
 <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 block mb-2 px-2">Root EM (REM)</label>
 <div className="relative group">
 <input 
 type="number" 
 value={remValue}
 onChange={handleRemChange}
 className="w-full p-6 bg-white dark:bg-[var(--panel)] border-2 border-gray-100 dark:border-[var(--border)] rounded-[10px] text-3xl font-semibold outline-none focus:border-border dark:focus:border-border focus:shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all duration-300 text-center dark:text-white"
 />
 <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 font-bold group-focus-within:text-foreground transition-colors">rem</span>
 </div>
 </div>
 </div>

 {/* Visual Preview */}
 <div className="mt-12 p-8 bg-gray-50/50 dark:bg-[var(--panel)]/30 rounded-[10px] border border-gray-100 dark:border-border flex flex-col items-center justify-center overflow-hidden min-h-[200px] relative">
 <div className="absolute top-4 left-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Visual Scale Preview</div>
 <div 
 className=" rounded-xl shadow-[0_0_30px_rgba(99,102,241,0.3)] transition-all duration-300 flex items-center justify-center text-white font-bold"
 style={{ 
 width: `${Math.min(Math.max(Number(pxValue) || 0, 16), 300)}px`, 
 height: `${Math.min(Math.max(Number(pxValue) || 0, 16), 300)}px`,
 opacity: (Number(pxValue) > 0) ? 1 : 0
 }}
 >
 {Number(pxValue) > 40 && `${pxValue}px`}
 </div>
 </div>
 </div>
 
 <div className="bg-accent dark:bg-accent border border-border dark:border-border rounded-[10px] p-6">
 <p className="text-sm font-bold text-foreground dark:text-foreground mb-2">Why use REM over PX?</p>
 <p className="text-sm text-foreground dark:text-foreground leading-relaxed">
 Using REM units for typography and spacing ensures your layout scales perfectly when users adjust their browser&apos;s default font size. This is a critical requirement for WCAG accessibility compliance.
 </p>
 </div>
 </div>
 )
}
