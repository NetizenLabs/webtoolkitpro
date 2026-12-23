'use client'

import React from 'react'
import { Linkedin, ExternalLink } from 'lucide-react'

interface LinkedInBadgeProps {
 vanity: string
 profileUrl: string
 displayName?: string
}

export default function LinkedInBadge({ vanity, profileUrl, displayName = 'Abu Sufyan' }: LinkedInBadgeProps) {
 return (
 <a
 href={`${profileUrl}?trk=wtkpro-author`}
 target="_blank"
 rel="noopener noreferrer"
 className="group block w-full bg-white dark:bg-[var(--panel)] rounded-[10px] border border-gray-100 dark:border-[var(--border)] hover:border-[var(--foreground)]/40 transition-all duration-300 overflow-hidden relative"
 >
 {/* Background Banner */}
 <div className="h-20 w-full from-[var(--foreground)] to-[var(--foreground)] relative">
 <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
 </div>
 
 {/* Profile Section */}
 <div className="px-6 pb-6 relative">
 {/* Avatar Placeholder / Icon */}
 <div className="w-16 h-16 rounded-full bg-white dark:bg-[var(--panel)] p-1.5 absolute -top-8 left-6 border border-gray-100 dark:border-[var(--border)] ">
 <div className="w-full h-full bg-[var(--foreground)]/10 rounded-full flex items-center justify-center text-[var(--foreground)]">
 <Linkedin className="w-6 h-6" fill="currentColor" />
 </div>
 </div>
 
 {/* External Link Icon */}
 <div className="absolute top-4 right-4">
 <ExternalLink className="w-4 h-4 text-gray-300 dark:text-[#4A6080] group-hover:text-[var(--foreground)] transition-colors" />
 </div>

 {/* Text Content */}
 <div className="pt-10">
 <h4 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-[var(--foreground)] transition-colors leading-tight">
 {displayName}
 </h4>
 <p className="text-xs text-gray-500 dark:text-[var(--muted-foreground)] mt-1 mb-4 font-medium">
 View full professional profile and connect on LinkedIn.
 </p>
 
 {/* View Profile Button */}
 <div className="w-full py-2.5 bg-[var(--foreground)]/5 hover:bg-[var(--foreground)]/10 text-[var(--foreground)] dark:text-[var(--foreground)] text-xs font-bold text-center rounded-lg transition-colors border border-[var(--foreground)]/10">
 View Profile
 </div>
 </div>
 </div>
 </a>
 )
}
