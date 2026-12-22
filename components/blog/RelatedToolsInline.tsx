import React from 'react'
import Link from '@/components/ui/NativeLink'
import { ToolConfig } from '@/types/tool'
import DynamicIcon from '@/components/ui/DynamicIcon'
import { ArrowRight, Wrench } from 'lucide-react'

interface RelatedToolsInlineProps {
  tools: ToolConfig[]
}

export default function RelatedToolsInline({ tools }: RelatedToolsInlineProps) {
  if (!tools || tools.length === 0) return null

  return (
    <div className="my-10 p-6 rounded-[10px] border border-[var(--border)] bg-[var(--panel)]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-md border border-[var(--border)] flex items-center justify-center shrink-0">
          <Wrench className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="text-[16px] font-medium tracking-[-0.01em]">Recommended Developer Utilities</h3>
          <p className="text-[13px] text-muted-foreground mt-0.5">Free, private, client-side tools relevant to this guide.</p>
        </div>
      </div>
      
      <div className="hairline-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link 
            key={tool.slug} 
            href={`/tools/${tool.slug}/`}
            className="group flex flex-col p-5 transition-colors"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-md border border-[var(--border)] flex items-center justify-center shrink-0">
                <DynamicIcon name={tool.icon || 'Zap'} className="w-4 h-4 text-muted-foreground" />
              </div>
              <h4 className="font-medium text-[14px]">{tool.name}</h4>
            </div>
            <p className="text-[13px] text-muted-foreground leading-relaxed flex-grow line-clamp-2 mb-4">
              {tool.content?.description || tool.function?.primary}
            </p>
            <div className="flex items-center justify-between text-[11px] mt-auto">
              <span className="text-muted-foreground uppercase tracking-[0.07em]">{tool.category}</span>
              <span className="font-medium flex items-center gap-1">
                Open Tool <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
