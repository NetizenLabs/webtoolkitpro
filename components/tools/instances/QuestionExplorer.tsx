'use client'
import React, { useState } from 'react'
import { Search, Zap, HelpCircle, ArrowRight, Copy, Check, Hash, Sparkles, Filter, Shield } from 'lucide-react'

interface Question {
 text: string
 intent: string
 relevance: number
}

const INTENT_COLORS: Record<string, string> = {
 'Budget': 'bg-accent text-foreground border-border dark:bg-accent dark:text-foreground dark:border-border',
 'Trust': 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800',
 'Technical': 'bg-accent text-foreground border-border dark:bg-accent dark:text-foreground dark:border-border',
 'Validation': 'bg-accent text-foreground border-border dark:bg-accent dark:text-foreground dark:border-border',
 'Comparison': 'bg-accent text-foreground border-border dark:bg-accent dark:text-foreground dark:border-border'
}

export default function QuestionExplorer() {
 const [keyword, setKeyword] = useState('')
 const [loading, setLoading] = useState(false)
 const [questions, setQuestions] = useState<Question[]>([])
 const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

 const findQuestions = async () => {
 if (!keyword) return
 setLoading(true)
 
 try {
 const res = await fetch(`/api/question-explorer/?keyword=${encodeURIComponent(keyword)}`)
 const data = await res.json()
 if (data.questions) {
 setQuestions(data.questions)
 } else {
 setQuestions([])
 }
 } catch (e) {
 console.error(e)
 } finally {
 setLoading(false)
 }
 }

 const handleCopy = (text: string, index: number) => {
 navigator.clipboard.writeText(text)
 setCopiedIndex(index)
 setTimeout(() => setCopiedIndex(null), 2000)
 }

 return (
 <div className="space-y-12">
 {/* Search Header */}
 <div className="relative group">
 <div className="absolute -inset-1 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
 <div className="relative flex flex-col md:flex-row gap-4 bg-white dark:bg-[var(--panel)] p-2 rounded-[2.5rem] border border-gray-100 dark:border-border ">
 <div className="relative flex-grow">
 <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
 <input 
 type="text" 
 placeholder="Enter your niche (e.g., 'roof repair' or 'SaaS marketing')..."
 className="w-full h-16 pl-16 pr-6 bg-transparent outline-none dark:text-white text-lg font-medium"
 value={keyword}
 onChange={(e) => setKeyword(e.target.value)}
 onKeyDown={(e) => e.key === 'Enter' && findQuestions()}
 />
 </div>
 <button 
 onClick={findQuestions}
 disabled={loading || !keyword}
 className="h-16 px-10 bg-accent hover:bg-accent text-white font-semibold rounded-[10px] transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95 group"
 >
 {loading ? (
 <Sparkles className="w-5 h-5 animate-spin" />
 ) : (
 <>
 Analyze Reddit <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
 </>
 )}
 </button>
 </div>
 <div className="mt-4 flex justify-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
 <span className="flex items-center gap-1"><Hash className="w-3 h-3" /> No Login Required</span>
 <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> Instant Analysis</span>
 <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Privacy First</span>
 </div>
 </div>

 {/* Results Area */}
 <div className="min-h-[400px]">
 {loading ? (
 <div className="flex flex-col items-center justify-center py-20 space-y-6">
 <div className="relative">
 <div className="w-20 h-20 border-4 border-border border-t-blue-600 rounded-full animate-spin"></div>
 <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-foreground animate-pulse" />
 </div>
 <div className="text-center">
 <h3 className="text-xl font-bold dark:text-white mb-2">Scanning Reddit Discussions...</h3>
 <p className="text-sm text-gray-500 dark:text-slate-400">Mapping user intent and common pain points for &quot;{keyword}&quot;</p>
 </div>
 </div>
 ) : questions.length > 0 ? (
 <div className="space-y-6 animate-in fade-in slide-in- duration-500">
 <div className="flex items-center justify-between px-4">
 <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
 <Filter className="w-4 h-4" /> Top Insights Found
 </h2>
 <div className="text-xs font-medium text-foreground bg-accent dark:bg-accent px-3 py-1 rounded-full">
 Showing {questions.length} Questions
 </div>
 </div>
 
 <div className="grid grid-cols-1 gap-4">
 {questions.map((q, i) => (
 <div key={i} className="group bg-white dark:bg-[var(--panel)] p-6 rounded-[10px] border border-gray-100 dark:border-border hover:border-border dark:hover:border-border transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
 <div className="flex items-start gap-6">
 <div className="w-12 h-12 shrink-0 bg-gray-50 dark:bg-[var(--panel)] rounded-[10px] flex items-center justify-center text-lg font-semibold text-gray-400 group-hover:bg-accent group-hover:text-white transition-colors">
 {i + 1}
 </div>
 <div className="space-y-2">
 <div className={`inline-block px-3 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-widest border ${INTENT_COLORS[q.intent]}`}>
 {q.intent} Intent
 </div>
 <p className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
 {q.text}
 </p>
 </div>
 </div>
 <button 
 onClick={() => handleCopy(q.text, i)}
 className="flex items-center gap-2 px-6 py-3 bg-gray-50 dark:bg-[var(--panel)] hover:bg-accent dark:hover:bg-accent text-gray-600 dark:text-slate-400 hover:text-foreground dark:hover:text-foreground font-bold rounded-xl transition-all active:scale-95 border border-transparent hover:border-border dark:hover:border-border"
 >
 {copiedIndex === i ? (
 <><Check className="w-4 h-4" /> Copied</>
 ) : (
 <><Copy className="w-4 h-4" /> Copy Question</>
 )}
 </button>
 </div>
 ))}
 </div>
 </div>
 ) : (
 <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-gray-100 dark:border-border rounded-[3rem]">
 <div className="w-20 h-20 bg-gray-50 dark:bg-[var(--panel)] rounded-full flex items-center justify-center mb-6">
 <HelpCircle className="w-10 h-10 text-gray-300" />
 </div>
 <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Discover What Users Want</h3>
 <p className="text-gray-500 dark:text-slate-400 max-w-sm text-center">
 Enter a niche above to see the top questions being discussed in communities like Reddit.
 </p>
 </div>
 )}
 </div>

 {/* Pro Tip */}
 <div className=" p-10 rounded-[3rem] text-white overflow-hidden relative">
 <div className="absolute top-0 right-0 w-64 h-64 bg-accent blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
 <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
 <div className="w-20 h-20 shrink-0 bg-white/10 backdrop-blur-xl rounded-[10px] flex items-center justify-center">
 <Sparkles className="w-10 h-10 text-foreground" />
 </div>
 <div className="space-y-4">
 <h4 className="text-2xl font-semibold uppercase tracking-tight">How to use these insights?</h4>
 <p className="text-slate-300 leading-relaxed max-w-2xl">
 Real questions found on social platforms are the &quot;Holy Grail&quot; of SEO. Use these as <strong>H2 or H3 headers</strong> in your blog posts, or create dedicated FAQ sections to win the Google &quot;People Also Ask&quot; snippet.
 </p>
 </div>
 </div>
 </div>
 </div>
 )
}
