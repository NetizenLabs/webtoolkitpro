'use client'

import { useEffect } from 'react'

/**
 * Phase 3 pipeline receiver (2026-12-22).
 *
 * Mounted on EVERY tool page (pilot and non-pilot) so a "Send output to…"
 * navigation from a pilot tool can land on any target tool, including
 * non-pilot ones like json-formatter. Renders nothing.
 *
 * Payload format: /tools/<slug>/#input=<base64url(utf8 output)>
 * The hash is used deliberately: it is never sent to the server, so pipelined
 * data stays in the browser, and reading it needs no useSearchParams (and
 * therefore no Suspense boundary).
 *
 * Injection is heuristic because tool components expose no input API: the
 * decoded text goes into the first textarea (else first text-like input) in
 * the tool container, using the native value setter so React controlled
 * components see the change, followed by bubbling input/change events.
 * Tools whose first field is not the main input (or that use a canvas/editor
 * surface with no textarea) will not receive the payload — see PR notes.
 */

export const MAX_PIPELINE_CHARS = 8000

function decodeBase64Url(encoded: string): string | null {
  try {
    const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
    const binary = atob(padded)
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    return new TextDecoder().decode(bytes)
  } catch {
    return null
  }
}

function setNativeValue(el: HTMLTextAreaElement | HTMLInputElement, value: string) {
  const proto =
    el instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : HTMLInputElement.prototype
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set
  if (setter) setter.call(el, value)
  else el.value = value
  el.dispatchEvent(new Event('input', { bubbles: true }))
  el.dispatchEvent(new Event('change', { bubbles: true }))
}

function inject(value: string): boolean {
  const container =
    document.querySelector('[data-pilot-tool]') ??
    document.querySelector('[data-agent-container="interactive-tool"]') ??
    document.querySelector('main') ??
    document.body
  const field =
    container.querySelector<HTMLTextAreaElement>('textarea:not([readonly])') ??
    container.querySelector<HTMLInputElement>(
      'input[type="text"]:not([readonly]), input[type="url"]:not([readonly]), input[type="search"]:not([readonly]), input:not([type]):not([readonly])'
    )
  if (!field) return false
  setNativeValue(field, value)
  return true
}

export default function PilotInputBridge() {
  useEffect(() => {
    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []

    const attempt = () => {
      const match = window.location.hash.match(/^#input=([A-Za-z0-9_-]+)$/)
      if (!match) return
      const encoded = match[1]
      if (encoded.length > MAX_PIPELINE_CHARS) return
      const value = decodeBase64Url(encoded)
      if (value === null || value === '') return
      // The tool component may hydrate/mount after this bridge; retry briefly.
      const tryInject = (retriesLeft: number) => {
        if (cancelled) return
        if (inject(value) || retriesLeft <= 0) return
        timers.push(setTimeout(() => tryInject(retriesLeft - 1), 400))
      }
      tryInject(5)
    }

    attempt()
    window.addEventListener('hashchange', attempt)
    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      window.removeEventListener('hashchange', attempt)
    }
  }, [])

  return null
}
