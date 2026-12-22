'use client'

import React, { useId, useState } from 'react'
import { MAX_PIPELINE_CHARS } from './PilotInputBridge'

/**
 * Phase 3 pipeline bar (2026-12-22): Copy output + "Send output to…".
 *
 * Tool components keep their output in internal state and expose no API, so
 * capture is a documented heuristic over the pilot tool container
 * ([data-pilot-tool], which contains only the tool UI — examples/FAQ live
 * outside it and can never be captured by mistake):
 *   1. a readonly textarea/input with a value (explicit output fields),
 *   2. otherwise the largest non-empty textarea after the first one
 *      (the first textarea is assumed to be the input),
 *   3. otherwise the largest non-empty <pre>/<code>/<output> text.
 * If none yields text, the user is told to run the tool / copy manually
 * instead of silently sending the input or an empty payload. Tools whose
 * result is rendered as plain <div> text or an image (e.g. favicon previews,
 * some calculator readouts) are a known limit of this heuristic.
 *
 * Sending navigates to /tools/<target>/#input=<base64url> where
 * PilotInputBridge (mounted on every tool page) injects it. Payloads whose
 * encoded form exceeds MAX_PIPELINE_CHARS are copied to the clipboard
 * instead of being put in a URL.
 */

export interface PipelineTarget {
  slug: string
  name: string
}

const PLACEHOLDER = /will appear here|output will|results? will appear/i

function captureOutput(): string {
  const container = document.querySelector('[data-pilot-tool]')
  if (!container) return ''

  const readonlyField = container.querySelector<
    HTMLTextAreaElement | HTMLInputElement
  >('textarea[readonly], input[readonly]')
  if (readonlyField?.value.trim()) return readonlyField.value

  const textareas = Array.from(container.querySelectorAll('textarea'))
  const outputTextareas = textareas.slice(1).filter((t) => t.value.trim())
  if (outputTextareas.length > 0) {
    return outputTextareas.sort((a, b) => b.value.length - a.value.length)[0].value
  }

  const blocks = Array.from(container.querySelectorAll('pre, code, output'))
    .map((el) => (el.textContent ?? '').trim())
    .filter((text) => text && !PLACEHOLDER.test(text))
  if (blocks.length > 0) {
    return blocks.sort((a, b) => b.length - a.length)[0]
  }

  return ''
}

function encodeBase64Url(value: string): string {
  const bytes = new TextEncoder().encode(value)
  let binary = ''
  bytes.forEach((b) => {
    binary += String.fromCharCode(b)
  })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    const helper = document.createElement('textarea')
    helper.value = value
    helper.style.position = 'fixed'
    helper.style.opacity = '0'
    document.body.appendChild(helper)
    helper.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    document.body.removeChild(helper)
    return ok
  }
}

export default function PilotPipelineBar({ targets }: { targets: PipelineTarget[] }) {
  const [target, setTarget] = useState('')
  const [message, setMessage] = useState('')
  const selectId = useId()
  const stickySelectId = useId()

  const onCopy = async () => {
    const output = captureOutput()
    if (!output) {
      setMessage('No output found yet — run the tool first, then copy.')
      return
    }
    setMessage((await copyText(output)) ? 'Output copied.' : 'Copy failed — select the output and copy it manually.')
  }

  const onSend = async () => {
    if (!target) {
      setMessage('Choose a tool to send the output to.')
      return
    }
    const output = captureOutput()
    if (!output) {
      setMessage('No output found yet — run the tool first, then send.')
      return
    }
    const encoded = encodeBase64Url(output)
    if (encoded.length > MAX_PIPELINE_CHARS) {
      const copied = await copyText(output)
      setMessage(
        copied
          ? 'Output is too large to send via URL, so it was copied — paste it into the next tool.'
          : 'Output is too large to send via URL — copy it manually into the next tool.'
      )
      return
    }
    window.location.href = `/tools/${target}/#input=${encoded}`
  }

  const controls = (id: string, label: string) => (
    <>
      <button type="button" className="btn min-h-11" onClick={onCopy} aria-label="Copy tool output">
        Copy output
      </button>
      {targets.length > 0 && (
        <>
          <label htmlFor={id} className="sr-only">
            {label}
          </label>
          <select
            id={id}
            className="btn min-h-11"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            aria-label={label}
          >
            <option value="">Send output to…</option>
            {targets.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-primary min-h-11"
            onClick={onSend}
            disabled={!target}
            aria-label="Send output to the selected tool"
          >
            Send
          </button>
        </>
      )}
    </>
  )

  return (
    <>
      <div
        className="flex flex-wrap items-center gap-2 mt-3"
        role="group"
        aria-label="Copy or send this tool's output to another tool"
      >
        {controls(selectId, 'Send output to another tool')}
        <span aria-live="polite" className="text-[13px]" style={{ color: 'var(--muted-foreground)' }}>
          {message}
        </span>
      </div>

      {/* Mobile sticky action bar: same state/handlers, thumb-reachable. */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 flex items-center gap-2 px-3 py-2 md:hidden"
        style={{
          background: 'var(--panel)',
          borderTop: '1px solid var(--border)',
          paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))',
        }}
        role="group"
        aria-label="Copy or send this tool's output (sticky bar)"
      >
        {controls(stickySelectId, 'Send output to another tool (sticky bar)')}
      </div>
    </>
  )
}
