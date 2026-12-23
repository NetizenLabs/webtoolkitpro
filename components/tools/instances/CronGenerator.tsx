'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { Clock, Info, Copy, Check, Trash2, Calendar } from 'lucide-react'

export default function CronGenerator() {
 const [cron, setCron] = useState('* * * * *')
 const [copied, setCopied] = useState(false)
 const [explanation, setExplanation] = useState('Runs every minute.')

 // State for individual parts
 const [minutes, setMinutes] = useState('*')
 const [hours, setHours] = useState('*')
 const [days, setDays] = useState('*')
 const [months, setMonths] = useState('*')
 const [weekdays, setWeekdays] = useState('*')

 const updateCron = useCallback(() => {
 const newCron = `${minutes} ${hours} ${days} ${months} ${weekdays}`
 setCron(newCron)
 generateExplanation(newCron)
 }, [minutes, hours, days, months, weekdays])

 const generateExplanation = (exp: string) => {
 // Simple mock explanation logic for visual demo
 // In a full production app, we would use a more robust cron-parser
 if (exp === '* * * * *') setExplanation('Runs every minute of every day.')
 else if (exp.startsWith('0')) setExplanation('Runs at the top of every hour.')
 else setExplanation(`Custom schedule: ${exp}. This task will trigger based on the defined time markers for system-level automation.`)
 }

 useEffect(() => {
 updateCron()
 }, [updateCron])

 const handleCopy = () => {
 navigator.clipboard.writeText(cron)
 setCopied(true)
 setTimeout(() => setCopied(false), 2000)
 }

 const presets = [
 { label: 'Every Minute', value: '* * * * *' },
 { label: 'Every Hour', value: '0 * * * *' },
 { label: 'Every Day at 12 AM', value: '0 0 * * *' },
 { label: 'Every Sunday at 12 AM', value: '0 0 * * 0' },
 { label: '1st of Every Month', value: '0 0 1 * *' },
 ]

 const applyPreset = (val: string) => {
 const parts = val.split(' ')
 setMinutes(parts[0])
 setHours(parts[1])
 setDays(parts[2])
 setMonths(parts[3])
 setWeekdays(parts[4])
 }

 return (
 <div className="space-y-8">
 {/* Cron Display */}
 <div className=" from-[var(--background)] to-[#111A30] border border-[var(--border)] rounded-[10px] p-8 shadow-[0_0_30px_rgba(0,212,180,0.1)] relative overflow-hidden group hover:shadow-[0_0_40px_rgba(0,212,180,0.15)] transition-shadow duration-500">
 <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 group-hover:rotate-12 transition-all duration-700">
 <Clock className="w-32 h-32 text-[var(--foreground)]" />
 </div>
 <div className="relative z-10">
 <label className="text-[10px] font-bold text-[var(--foreground)] uppercase tracking-widest mb-4 block drop-shadow-[0_0_8px_rgba(0,212,180,0.5)]">Generated Expression</label>
 <div className="flex items-center justify-between gap-4">
 <span className="text-4xl md:text-6xl font-mono font-semibold text-white tracking-tighter drop-">
 {cron}
 </span>
 <button 
 onClick={handleCopy}
 className={`p-4 rounded-[10px] transition-all duration-300 active:scale-95 border ${
 copied 
 ? 'bg-[var(--foreground)]/20 border-[var(--foreground)] text-[var(--foreground)] shadow-[0_0_20px_rgba(0,212,180,0.3)]' 
 : 'bg-[var(--border)]/50 border-[var(--border)] text-gray-400 hover:text-white hover:bg-[var(--border)]'
 }`}
 >
 {copied ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
 </button>
 </div>
 <div className="mt-6 flex items-center gap-2 text-[var(--foreground)] font-medium text-sm bg-[var(--foreground)]/10 border border-[var(--foreground)]/20 rounded-xl p-4 w-max ">
 <Info className="w-4 h-4 shrink-0" />
 {explanation}
 </div>
 </div>
 </div>

 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
 {/* Visual Controls */}
 <div className="lg:col-span-2 space-y-6">
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <div>
 <label className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2 block">Minutes (0-59)</label>
 <input 
 type="text" value={minutes} onChange={(e) => setMinutes(e.target.value)}
 className="w-full bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-xl px-4 py-3 font-mono text-sm dark:text-white focus:ring-2 focus:ring-[var(--foreground)] outline-none"
 />
 </div>
 <div>
 <label className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2 block">Hours (0-23)</label>
 <input 
 type="text" value={hours} onChange={(e) => setHours(e.target.value)}
 className="w-full bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-xl px-4 py-3 font-mono text-sm dark:text-white focus:ring-2 focus:ring-[var(--foreground)] outline-none"
 />
 </div>
 <div>
 <label className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2 block">Day of Month (1-31)</label>
 <input 
 type="text" value={days} onChange={(e) => setDays(e.target.value)}
 className="w-full bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-xl px-4 py-3 font-mono text-sm dark:text-white focus:ring-2 focus:ring-[var(--foreground)] outline-none"
 />
 </div>
 <div>
 <label className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2 block">Month (1-12)</label>
 <input 
 type="text" value={months} onChange={(e) => setMonths(e.target.value)}
 className="w-full bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-xl px-4 py-3 font-mono text-sm dark:text-white focus:ring-2 focus:ring-[var(--foreground)] outline-none"
 />
 </div>
 <div className="sm:col-span-2">
 <label className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2 block">Day of Week (0-6)</label>
 <input 
 type="text" value={weekdays} onChange={(e) => setWeekdays(e.target.value)}
 className="w-full bg-white dark:bg-[var(--panel)] border border-gray-100 dark:border-[var(--border)] rounded-xl px-4 py-3 font-mono text-sm dark:text-white focus:ring-2 focus:ring-[var(--foreground)] outline-none"
 />
 </div>
 </div>
 </div>

 {/* Presets Sidebar */}
 <div className="space-y-6">
 <label className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">Common Presets</label>
 <div className="space-y-3">
 {presets.map((p, idx) => (
 <button
 key={idx}
 onClick={() => applyPreset(p.value)}
 className="w-full flex items-center justify-between p-4 bg-gray-50/50 dark:bg-[var(--panel)]/50 border border-gray-100 dark:border-[var(--border)] rounded-[10px] hover:border-[var(--foreground)]/50 hover:bg-white dark:hover:bg-[var(--panel)] hover:shadow-[0_0_20px_rgba(0,212,180,0.1)] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 group"
 >
 <div className="text-left">
 <span className="block text-xs font-bold text-gray-900 dark:text-white mb-1 group-hover:text-[var(--foreground)] transition-colors">{p.label}</span>
 <code className="text-[10px] text-gray-500 font-mono bg-gray-100 dark:bg-[var(--border)] px-2 py-0.5 rounded">{p.value}</code>
 </div>
 <Calendar className="w-5 h-5 text-gray-400 group-hover:text-[var(--foreground)] group-hover:scale-110 transition-all duration-300 drop-" />
 </button>
 ))}
 </div>
 </div>
 </div>

 {/* Guide */}
 <div className="p-6 bg-[var(--panel)] border border-[var(--border)] rounded-[10px]">
 <h5 className="text-sm font-bold text-white mb-3">Cron Syntax Quick Guide</h5>
 <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
 <div className="space-y-1">
 <span className="block text-[10px] font-bold text-[var(--foreground)]">Minute</span>
 <span className="block text-xs text-gray-500 font-mono">0-59</span>
 </div>
 <div className="space-y-1">
 <span className="block text-[10px] font-bold text-[var(--foreground)]">Hour</span>
 <span className="block text-xs text-gray-500 font-mono">0-23</span>
 </div>
 <div className="space-y-1">
 <span className="block text-[10px] font-bold text-[var(--foreground)]">Day</span>
 <span className="block text-xs text-gray-500 font-mono">1-31</span>
 </div>
 <div className="space-y-1">
 <span className="block text-[10px] font-bold text-[var(--foreground)]">Month</span>
 <span className="block text-xs text-gray-500 font-mono">1-12</span>
 </div>
 <div className="space-y-1">
 <span className="block text-[10px] font-bold text-[var(--foreground)]">Weekday</span>
 <span className="block text-xs text-gray-500 font-mono">0-6</span>
 </div>
 </div>
 </div>
 </div>
 )
}
