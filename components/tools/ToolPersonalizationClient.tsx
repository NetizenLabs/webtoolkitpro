"use client";

import React, { useEffect } from 'react';
import { Star } from 'lucide-react';
import { usePersonalization } from '@/hooks/usePersonalization';

interface Props {
  slug: string;
  name: string;
}

/** Favorite toggle + recently-used tracking (localStorage only). */
export default function ToolPersonalizationClient({ slug, name }: Props) {
  const { favorites, toggleFavorite, addRecent, isLoaded } = usePersonalization();

  useEffect(() => {
    addRecent(slug);
  }, [slug, addRecent]);

  const isFav = favorites.includes(slug);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(slug)}
      aria-pressed={isFav}
      aria-label={isFav ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
      title={isFav ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
      className="btn min-h-11 px-3.5 gap-2"
      style={isLoaded && isFav ? { background: 'var(--accent)', borderColor: 'var(--border-strong)' } : undefined}
    >
      <Star className="w-4 h-4" strokeWidth={1.5} fill={isLoaded && isFav ? 'currentColor' : 'none'} />
      {isLoaded && isFav ? 'Favorited' : 'Favorite'}
    </button>
  );
}
