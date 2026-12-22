"use client";

import React from 'react';
import Link from '@/components/ui/NativeLink';
import { usePersonalization } from '@/hooks/usePersonalization';

interface DashboardProps {
  allTools: { name: string; slug: string; icon?: string }[];
}

/** Favorites + recently used tools from localStorage. Renders nothing for new visitors. */
export default function PersonalizationDashboard({ allTools }: DashboardProps) {
  const { favorites, recents, isLoaded } = usePersonalization();

  if (!isLoaded || (favorites.length === 0 && recents.length === 0)) return null;

  const bySlug = new Map(allTools.map((t) => [t.slug, t]));
  const favTools = favorites.map((s) => bySlug.get(s)).filter(Boolean) as DashboardProps['allTools'];
  const recentTools = recents.map((s) => bySlug.get(s)).filter(Boolean) as DashboardProps['allTools'];
  if (favTools.length === 0 && recentTools.length === 0) return null;

  const row = (title: string, tools: DashboardProps['allTools']) =>
    tools.length > 0 && (
      <div>
        <h2 className="text-[12px] uppercase tracking-[0.07em] font-medium mb-3" style={{ color: 'var(--muted-foreground)' }}>
          {title}
        </h2>
        <div className="flex flex-wrap gap-2">
          {tools.map((t) => (
            <Link key={t.slug} href={`/tools/${t.slug}/`} className="btn min-h-11 px-3.5">
              {t.name}
            </Link>
          ))}
        </div>
      </div>
    );

  return (
    <section aria-label="Your tools" className="py-8 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="grid gap-6 md:grid-cols-2">
        {row('Favorites', favTools)}
        {row('Recently used', recentTools)}
      </div>
    </section>
  );
}
