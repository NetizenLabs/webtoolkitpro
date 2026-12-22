'use client'

import React, { useState } from 'react'
import { Check, Copy, Download, FileSearch, FileText } from 'lucide-react'
import { extractPdfText } from '@/lib/pdf-text'
import { CheckerPanel, ErrorBox, formatBytes } from './_checker-ui'

const MAX_BYTES = 25 * 1024 * 1024

export default function PdfToTextExtractor() {
  const [file, setFile] = useState<File | null>(null)
  const [text, setText] = useState('')
  const [meta, setMeta] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleFile = async (selected: File | undefined) => {
    if (!selected) return
    setError('')
    setText('')
    setMeta('')
    setCopied(false)
    if (selected.size > MAX_BYTES) {
      setError(`That PDF is ${formatBytes(selected.size)} — the limit here is 25 MB.`)
      return
    }
    setFile(selected)
    setLoading(true)
    try {
      const result = await extractPdfText(selected)
      if (!result.text.trim()) {
        setError(
          result.encrypted
            ? 'This PDF is encrypted and its text streams could not be read. Remove the password protection and try again.'
            : 'No text layer found. This looks like a scanned/image PDF — it needs OCR, which this tool does not do.',
        )
      } else {
        setText(result.text)
        const words = result.text.split(/\s+/).filter(Boolean).length
        setMeta(
          `${result.pageCount ? `${result.pageCount} page(s) · ` : ''}${words} words · ${result.text.length} characters`,
        )
      }
    } catch (e: any) {
      setError(e.message || 'Could not read that PDF.')
    } finally {
      setLoading(false)
    }
  }

  const download = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${(file?.name || 'extracted').replace(/\.pdf$/i, '')}.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <CheckerPanel title="PDF Text Extractor" icon={<FileSearch className="w-5 h-5" />}>
      <label className="flex flex-col items-center justify-center cursor-pointer bg-gray-50 dark:bg-[#0B1120] rounded-[2rem] p-12 border-2 border-dashed border-gray-100 dark:border-[#1E2D47]">
        <FileText className="w-10 h-10 text-red-500 mb-4" />
        <span className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">
          {file ? file.name : 'Select PDF Document'}
        </span>
        <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">
          {file ? formatBytes(file.size) : 'PDF only · max 25 MB · processed in your browser'}
        </span>
        <input
          type="file"
          className="hidden"
          accept="application/pdf,.pdf"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </label>

      {loading && <p className="mt-6 text-sm font-bold text-gray-500">Extracting text…</p>}
      {error && <ErrorBox message={error} />}

      {text && (
        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-gray-500">{meta}</span>
            <div className="flex gap-2">
              <button
                onClick={async () => {
                  await navigator.clipboard.writeText(text)
                  setCopied(true)
                }}
                className="px-4 py-2 bg-gray-100 dark:bg-[#1E2D47] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 dark:text-white"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                onClick={download}
                className="px-4 py-2 bg-[#00D4B4] text-[#0B1120] rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Download .txt
              </button>
            </div>
          </div>
          <textarea
            readOnly
            value={text}
            rows={16}
            className="w-full p-5 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-[#1E2D47] rounded-2xl text-sm dark:text-gray-200 whitespace-pre-wrap"
          />
          <p className="text-xs text-gray-500">
            Extracted locally from the PDF text layer — the file was not uploaded. Layout is approximated with
            line breaks; columns and tables may interleave. Scanned PDFs need OCR.
          </p>
        </div>
      )}
    </CheckerPanel>
  )
}
