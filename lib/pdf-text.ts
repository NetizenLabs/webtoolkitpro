/**
 * Minimal client-side PDF text extractor (2026-12-22).
 *
 * No PDF library is in the dependency tree, so this parses the parts of
 * the format that carry text: FlateDecode content streams, Tj/TJ/'/"
 * text-showing operators, and ToUnicode CMaps for subsetted fonts.
 * It handles most born-digital PDFs. It does not do OCR (scanned PDFs
 * have no text layer), decrypt encrypted files, or reconstruct layout
 * beyond line breaks — and it says so instead of inventing output.
 * The file never leaves the browser.
 */

export interface PdfExtractResult {
  text: string
  pageCount: number | null
  contentStreams: number
  encrypted: boolean
}

const CP1252: Record<number, string> = {
  0x80: '€', 0x82: '‚', 0x83: 'ƒ', 0x84: '„', 0x85: '…', 0x86: '†', 0x87: '‡',
  0x88: 'ˆ', 0x89: '‰', 0x8a: 'Š', 0x8b: '‹', 0x8c: 'Œ', 0x8e: 'Ž', 0x91: '‘',
  0x92: '’', 0x93: '“', 0x94: '”', 0x95: '•', 0x96: '–', 0x97: '—', 0x98: '˜',
  0x99: '™', 0x9a: 'š', 0x9b: '›', 0x9c: 'œ', 0x9e: 'ž', 0x9f: 'Ÿ',
}

async function inflate(data: Uint8Array): Promise<Uint8Array | null> {
  for (const format of ['deflate', 'deflate-raw'] as const) {
    try {
      const stream = new Blob([data as BlobPart]).stream().pipeThrough(new DecompressionStream(format))
      return new Uint8Array(await new Response(stream).arrayBuffer())
    } catch {
      // try the next format
    }
  }
  return null
}

function latin1(bytes: Uint8Array): string {
  let out = ''
  for (let i = 0; i < bytes.length; i += 0x8000) {
    out += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  }
  return out
}

interface PdfStream {
  dict: string
  data: Uint8Array
  objectNumber: number | null
}

function findStreams(raw: string, bytes: Uint8Array): PdfStream[] {
  const streams: PdfStream[] = []
  const pattern = /stream\r?\n/g
  let match: RegExpExecArray | null
  while ((match = pattern.exec(raw)) !== null) {
    const start = match.index + match[0].length
    const end = raw.indexOf('endstream', start)
    if (end === -1) break
    // Dictionary immediately before the stream keyword.
    const dictStart = Math.max(raw.lastIndexOf('<<', match.index), match.index - 2048)
    const dict = raw.slice(dictStart, match.index)
    const objectMatch = raw.slice(Math.max(0, match.index - 4096), match.index).match(/(\d+)\s+\d+\s+obj[\s\S]*$/)
    let dataEnd = end
    // Stream data usually ends with a newline before endstream.
    if (bytes[dataEnd - 1] === 0x0a) dataEnd--
    if (bytes[dataEnd - 1] === 0x0d) dataEnd--
    streams.push({
      dict,
      data: bytes.subarray(start, dataEnd),
      objectNumber: objectMatch ? Number(objectMatch[1]) : null,
    })
    pattern.lastIndex = end + 'endstream'.length
  }
  return streams
}

/** Parse a ToUnicode CMap into code (hex string) -> unicode string. */
function parseCMap(text: string): Map<string, string> {
  const map = new Map<string, string>()
  const decodeDst = (hex: string) => {
    let out = ''
    for (let i = 0; i + 4 <= hex.length; i += 4) {
      out += String.fromCharCode(parseInt(hex.slice(i, i + 4), 16))
    }
    return out
  }
  for (const section of text.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
    for (const pair of section[1].matchAll(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g)) {
      map.set(pair[1].toLowerCase(), decodeDst(pair[2]))
    }
  }
  for (const section of text.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    for (const range of section[1].matchAll(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*(?:<([0-9a-fA-F]+)>|\[([^\]]*)\])/g)) {
      const from = parseInt(range[1], 16)
      const to = parseInt(range[2], 16)
      const width = range[1].length
      if (to - from > 65536) continue
      if (range[3]) {
        const dstStart = parseInt(range[3].slice(-4), 16)
        const dstPrefix = range[3].slice(0, -4)
        for (let code = from; code <= to; code++) {
          map.set(
            code.toString(16).padStart(width, '0'),
            decodeDst(dstPrefix + (dstStart + (code - from)).toString(16).padStart(4, '0')),
          )
        }
      } else if (range[4]) {
        const values = [...range[4].matchAll(/<([0-9a-fA-F]+)>/g)].map((v) => v[1])
        values.forEach((value, i) => {
          map.set((from + i).toString(16).padStart(width, '0'), decodeDst(value))
        })
      }
    }
  }
  return map
}

function decodePdfString(bytes: number[], cmap: Map<string, string> | null): string {
  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    let out = ''
    for (let i = 2; i + 1 < bytes.length; i += 2) out += String.fromCharCode((bytes[i] << 8) | bytes[i + 1])
    return out
  }
  if (cmap && cmap.size) {
    // Try 2-byte codes first (CID fonts), then 1-byte.
    const hex = bytes.map((b) => b.toString(16).padStart(2, '0')).join('')
    let out = ''
    let matched = 0
    for (let i = 0; i + 4 <= hex.length; i += 4) {
      const hit = cmap.get(hex.slice(i, i + 4))
      if (hit !== undefined) matched++
      out += hit ?? ''
    }
    if (matched > 0 && matched >= hex.length / 8) return out
    out = ''
    matched = 0
    for (let i = 0; i + 2 <= hex.length; i += 2) {
      const hit = cmap.get(hex.slice(i, i + 2))
      if (hit !== undefined) matched++
      out += hit ?? ''
    }
    if (matched > 0) return out
  }
  return bytes.map((b) => CP1252[b] ?? String.fromCharCode(b)).join('')
}

/** Tokenize a content stream and pull out shown text with line breaks. */
function extractFromContentStream(
  content: string,
  fontCmaps: Map<string, Map<string, string>>,
  fallbackCmap: Map<string, string> | null,
): string {
  const lines: string[] = []
  let current = ''
  let currentFont = ''
  const stack: Array<{ kind: 'string'; bytes: number[] } | { kind: 'number'; value: number } | { kind: 'name'; value: string } | { kind: 'array'; items: Array<{ bytes?: number[]; value?: number }> }> = []

  const flush = () => {
    if (current.trim()) lines.push(current.replace(/\s+/g, ' ').trim())
    current = ''
  }
  const cmapFor = () => fontCmaps.get(currentFont) || fallbackCmap
  const showBytes = (bytes: number[]) => {
    current += decodePdfString(bytes, cmapFor())
  }

  let i = 0
  const readLiteralString = (): number[] => {
    // content[i] === '('
    const bytes: number[] = []
    let depth = 1
    i++
    while (i < content.length && depth > 0) {
      const ch = content[i]
      if (ch === '\\') {
        const next = content[i + 1]
        if (next === 'n') { bytes.push(10); i += 2 }
        else if (next === 'r') { bytes.push(13); i += 2 }
        else if (next === 't') { bytes.push(9); i += 2 }
        else if (next === '(' || next === ')' || next === '\\') { bytes.push(next.charCodeAt(0)); i += 2 }
        else if (/[0-7]/.test(next || '')) {
          let octal = ''
          let j = i + 1
          while (j < content.length && octal.length < 3 && /[0-7]/.test(content[j])) octal += content[j++]
          bytes.push(parseInt(octal, 8))
          i = j
        } else if (next === '\n' || next === '\r') {
          i += 2
          if (next === '\r' && content[i] === '\n') i++
        } else {
          i += 2
        }
      } else if (ch === '(') {
        depth++
        bytes.push(40)
        i++
      } else if (ch === ')') {
        depth--
        if (depth > 0) bytes.push(41)
        i++
      } else {
        bytes.push(ch.charCodeAt(0) & 0xff)
        i++
      }
    }
    return bytes
  }
  const readHexString = (): number[] => {
    const end = content.indexOf('>', i)
    const hex = content.slice(i + 1, end === -1 ? content.length : end).replace(/\s+/g, '')
    i = end === -1 ? content.length : end + 1
    const padded = hex.length % 2 ? hex + '0' : hex
    const bytes: number[] = []
    for (let j = 0; j + 2 <= padded.length; j += 2) bytes.push(parseInt(padded.slice(j, j + 2), 16))
    return bytes
  }

  while (i < content.length) {
    const ch = content[i]
    if (ch === '(') {
      stack.push({ kind: 'string', bytes: readLiteralString() })
    } else if (ch === '<' && content[i + 1] !== '<') {
      stack.push({ kind: 'string', bytes: readHexString() })
    } else if (ch === '[') {
      // TJ array: strings and kerning numbers until ]
      const items: Array<{ bytes?: number[]; value?: number }> = []
      i++
      while (i < content.length && content[i] !== ']') {
        if (content[i] === '(') items.push({ bytes: readLiteralString() })
        else if (content[i] === '<' && content[i + 1] !== '<') items.push({ bytes: readHexString() })
        else {
          const num = content.slice(i).match(/^-?\d*\.?\d+/)
          if (num) {
            items.push({ value: Number(num[0]) })
            i += num[0].length
          } else i++
        }
      }
      i++ // skip ]
      stack.push({ kind: 'array', items })
    } else if (ch === '/') {
      const name = content.slice(i).match(/^\/([^\s/<>\[\](){}%]+)/)
      if (name) {
        stack.push({ kind: 'name', value: name[1] })
        i += name[0].length
      } else i++
    } else if (/[-+0-9.]/.test(ch)) {
      const num = content.slice(i).match(/^-?\d*\.?\d+/)
      if (num && num[0] !== '-' && num[0] !== '.') {
        stack.push({ kind: 'number', value: Number(num[0]) })
        i += num[0].length
      } else i++
    } else if (/[A-Za-z'"*]/.test(ch)) {
      const op = content.slice(i).match(/^[A-Za-z'"*]+/)
      if (!op) { i++; continue }
      const operator = op[0]
      i += operator.length
      if (operator === 'Tf') {
        const name = [...stack].reverse().find((s) => s.kind === 'name')
        if (name && name.kind === 'name') currentFont = name.value
      } else if (operator === 'Tj' || operator === "'" || operator === '"') {
        if (operator !== 'Tj') flush()
        const str = [...stack].reverse().find((s) => s.kind === 'string')
        if (str && str.kind === 'string') showBytes(str.bytes)
      } else if (operator === 'TJ') {
        const array = [...stack].reverse().find((s) => s.kind === 'array')
        if (array && array.kind === 'array') {
          for (const item of array.items) {
            if (item.bytes) showBytes(item.bytes)
            else if (item.value !== undefined && item.value < -250 && !current.endsWith(' ')) current += ' '
          }
        }
      } else if (operator === 'Td' || operator === 'TD') {
        const numbers = stack.filter((s) => s.kind === 'number') as Array<{ value: number }>
        const ty = numbers.length >= 2 ? numbers[numbers.length - 1].value : 0
        if (ty !== 0) flush()
        else if (current && !current.endsWith(' ')) current += ' '
      } else if (operator === 'T*' || operator === 'ET') {
        flush()
      } else if (operator === 'Tm') {
        flush()
      }
      stack.length = 0
    } else {
      i++
    }
  }
  flush()
  return lines.join('\n')
}

export async function extractPdfText(file: File): Promise<PdfExtractResult> {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const raw = latin1(bytes)
  if (!raw.startsWith('%PDF-')) {
    throw new Error('That file does not start with a %PDF- header — it is not a PDF.')
  }
  const encrypted = /\/Encrypt\b/.test(raw)
  const pageCountMatch = raw.match(/\/Type\s*\/Pages\b[\s\S]{0,200}?\/Count\s+(\d+)/)
  const pageCount = pageCountMatch
    ? Number(pageCountMatch[1])
    : (raw.match(/\/Type\s*\/Page[^s]/g) || []).length || null

  const streams = findStreams(raw, bytes)
  const decoded: Array<{ dict: string; text: string; objectNumber: number | null }> = []
  for (const stream of streams) {
    if (/\/Type\s*\/ObjStm/.test(stream.dict) || /\/Subtype\s*\/Image/.test(stream.dict)) continue
    let data: Uint8Array | null = stream.data
    if (/FlateDecode/.test(stream.dict)) {
      data = await inflate(stream.data)
      if (!data) continue
    } else if (/\/(DCTDecode|JPXDecode|CCITTFaxDecode|JBIG2Decode)/.test(stream.dict)) {
      continue
    }
    decoded.push({ dict: stream.dict, text: latin1(data), objectNumber: stream.objectNumber })
  }

  // ToUnicode CMaps, associated to fonts where the file structure allows.
  const cmapByObject = new Map<number, Map<string, string>>()
  const allCmaps: Array<Map<string, string>> = []
  for (const stream of decoded) {
    if (stream.text.includes('beginbfchar') || stream.text.includes('beginbfrange')) {
      const cmap = parseCMap(stream.text)
      allCmaps.push(cmap)
      if (stream.objectNumber !== null) cmapByObject.set(stream.objectNumber, cmap)
    }
  }
  const fontCmaps = new Map<string, Map<string, string>>()
  // Font object -> its ToUnicode object.
  const fontObjectCmap = new Map<number, Map<string, string>>()
  for (const obj of raw.matchAll(/(\d+)\s+\d+\s+obj([\s\S]*?)endobj/g)) {
    const toUnicode = obj[2].match(/\/ToUnicode\s+(\d+)\s+\d+\s+R/)
    if (toUnicode && cmapByObject.has(Number(toUnicode[1]))) {
      fontObjectCmap.set(Number(obj[1]), cmapByObject.get(Number(toUnicode[1]))!)
    }
  }
  // Resource name (/F1) -> font object.
  for (const resource of raw.matchAll(/\/([A-Za-z0-9_+-]+)\s+(\d+)\s+\d+\s+R/g)) {
    const cmap = fontObjectCmap.get(Number(resource[2]))
    if (cmap) fontCmaps.set(resource[1], cmap)
  }
  const fallbackCmap = allCmaps.length === 1 ? allCmaps[0] : null

  const contentStreams = decoded.filter(
    (s) => /\bBT\b/.test(s.text) && /(Tj|TJ|'|")/.test(s.text) && !s.text.includes('beginbfchar'),
  )
  const sections = contentStreams
    .map((s) => extractFromContentStream(s.text, fontCmaps, fallbackCmap))
    .filter((section) => section.trim())

  const labelPages = pageCount !== null && sections.length === pageCount && pageCount > 1
  const text = sections
    .map((section, index) => (labelPages ? `— Page ${index + 1} —\n${section}` : section))
    .join('\n\n')

  return { text, pageCount, contentStreams: contentStreams.length, encrypted }
}
