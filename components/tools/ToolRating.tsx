'use client'

import React, { useState, useEffect } from 'react'
import { Star } from 'lucide-react'

interface ToolRatingProps {
  toolName: string
  slug: string
}

export default function ToolRating({ toolName, slug }: ToolRatingProps) {
  const [ownRating, setOwnRating] = useState<number | null>(null)
  const [hoveredStar, setHoveredStar] = useState<number | null>(null)
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const voted = localStorage.getItem(`wtkpro_rating_${slug}`)
      const parsed = voted ? parseInt(voted, 10) : NaN
      if (parsed >= 1 && parsed <= 5) setOwnRating(parsed)
    }
  }, [slug])

  const handleVote = async (rating: number) => {
    if (ownRating !== null) return
    setOwnRating(rating)
    localStorage.setItem(`wtkpro_rating_${slug}`, rating.toString())

    try {
      await fetch('/api/rate/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, toolName, rating })
      })
    } catch (e) {
      console.error('Failed to submit rating notification', e)
    }
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-4 text-sm" aria-label={`Rating for ${toolName}`}>
      <div className="flex items-center gap-1" onMouseLeave={() => setHoveredStar(null)}>
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = hoveredStar !== null ? star <= hoveredStar : (ownRating !== null ? star <= ownRating : false);

          return (
            <button
              key={star}
              onClick={() => handleVote(star)}
              onMouseEnter={() => setHoveredStar(star)}
              disabled={ownRating !== null}
              className={`transition-all ${ownRating !== null ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
              aria-label={`Rate ${star} stars`}
            >
              <Star 
                className={`w-5 h-5 ${
                  isFilled ? 'fill-amber-400 text-amber-400' : 
                  'fill-transparent text-gray-300 dark:text-gray-600'
                }`} 
              />
            </button>
          )
        })}
      </div>
      <div className="flex items-center gap-2">
        <span className="text-gray-500 dark:text-[#8A9BBE]">
          {ownRating !== null ? `You rated this ${ownRating} of 5` : 'Rate this tool'}
        </span>
        {ownRating !== null && (
          <span className="text-green-600 dark:text-green-400 text-xs font-medium ml-2 transition-opacity duration-300">
            Thanks for rating!
          </span>
        )}
      </div>
    </div>
  )
}
