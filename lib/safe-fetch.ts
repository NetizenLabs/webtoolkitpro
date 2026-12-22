import dns from 'dns'
import http from 'http'
import https from 'https'
import net from 'net'
import tls from 'tls'
import zlib from 'zlib'

/**
 * SSRF-safe server-side fetching for the checker tools (2026-12-22 rebuild).
 *
 * Every URL a visitor enters is treated as hostile:
 * - http/https only, no embedded credentials, ports 80/443 only
 * - hostname is resolved first and the connection is pinned to a validated
 *   public IP (no DNS-rebinding TOCTOU gap); any private/reserved address
 *   in the answer rejects the whole request
 * - redirects are followed manually (max 5) and every hop is re-validated
 * - per-request timeout and a hard response-size cap
 * - TLS certificate identity is checked against the real hostname even
 *   though the socket connects to the pinned IP
 */

export class SafeFetchError extends Error {
  status: number
  constructor(message: string, status = 400) {
    super(message)
    this.status = status
  }
}

const BLOCKED_HOST_SUFFIXES = ['.localhost', '.local', '.internal', '.home', '.corp', '.lan']

export function normalizeUrl(input: string): URL {
  const raw = (input || '').trim()
  if (!raw) throw new SafeFetchError('Enter a URL or domain first.')
  let url: URL
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`)
  } catch {
    throw new SafeFetchError(`"${raw.slice(0, 80)}" is not a valid URL.`)
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new SafeFetchError('Only http:// and https:// URLs can be checked.')
  }
  if (url.username || url.password) {
    throw new SafeFetchError('URLs with embedded credentials are not accepted.')
  }
  const port = url.port ? Number(url.port) : url.protocol === 'https:' ? 443 : 80
  if (port !== 80 && port !== 443) {
    throw new SafeFetchError('Only ports 80 and 443 can be checked.')
  }
  const host = url.hostname.toLowerCase()
  if (
    host === 'localhost' ||
    BLOCKED_HOST_SUFFIXES.some((s) => host.endsWith(s)) ||
    (!host.includes('.') && net.isIP(host) === 0)
  ) {
    throw new SafeFetchError('That host is not a public website address.')
  }
  return url
}

export function normalizeDomain(input: string): string {
  const raw = (input || '').trim().toLowerCase()
  if (!raw) throw new SafeFetchError('Enter a domain first.')
  // Accept a full URL and reduce it to the hostname.
  const host = raw.includes('://') || raw.includes('/')
    ? normalizeUrl(raw).hostname
    : raw.replace(/:\d+$/, '').replace(/\.$/, '')
  if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(host) && net.isIP(host) === 0) {
    throw new SafeFetchError(`"${raw.slice(0, 80)}" is not a valid domain.`)
  }
  if (host === 'localhost' || BLOCKED_HOST_SUFFIXES.some((s) => host.endsWith(s))) {
    throw new SafeFetchError('That host is not a public website address.')
  }
  return host
}

function ipv4ToInt(ip: string): number {
  return ip.split('.').reduce((acc, part) => (acc << 8) + Number(part), 0) >>> 0
}

const IPV4_BLOCKED: Array<[string, number]> = [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
  ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24],
  ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
]

export function isPrivateIp(ip: string): boolean {
  const version = net.isIP(ip)
  if (version === 4) {
    const value = ipv4ToInt(ip)
    return IPV4_BLOCKED.some(([base, bits]) => {
      const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0
      return (value & mask) === (ipv4ToInt(base) & mask)
    })
  }
  if (version === 6) {
    const lower = ip.toLowerCase()
    if (lower === '::1' || lower === '::') return true
    // IPv4-mapped / compatible addresses: judge by the embedded IPv4.
    const mapped = lower.match(/::ffff:(\d+\.\d+\.\d+\.\d+)$/)
    if (mapped) return isPrivateIp(mapped[1])
    const first = parseInt(lower.split(':')[0] || '0', 16)
    if ((first & 0xffc0) === 0xfe80) return true // fe80::/10 link-local
    if ((first & 0xfe00) === 0xfc00) return true // fc00::/7 unique-local
    if ((first & 0xff00) === 0xff00) return true // ff00::/8 multicast
    if (lower.startsWith('2001:db8:') || lower === '2001:db8::') return true // documentation
    if (lower.startsWith('64:ff9b:')) return true // NAT64 translation
    return false
  }
  return true // unparseable: treat as unsafe
}

/** Resolve a hostname and return only validated public IPs (throws otherwise). */
export async function resolvePublicIps(hostname: string): Promise<string[]> {
  if (net.isIP(hostname)) {
    if (isPrivateIp(hostname)) {
      throw new SafeFetchError('That IP address is private or reserved and cannot be checked.')
    }
    return [hostname]
  }
  let records: dns.LookupAddress[]
  try {
    records = await dns.promises.lookup(hostname, { all: true, verbatim: true })
  } catch {
    throw new SafeFetchError(`Could not resolve ${hostname} — check the domain exists.`, 502)
  }
  if (!records.length) {
    throw new SafeFetchError(`Could not resolve ${hostname} — check the domain exists.`, 502)
  }
  // If any answer is private, refuse: mixed answers are a rebinding signal.
  if (records.some((r) => isPrivateIp(r.address))) {
    throw new SafeFetchError('That host resolves to a private or reserved address and cannot be checked.')
  }
  // Prefer IPv4: some serverless egress paths have no IPv6 route.
  return records.sort((a, b) => a.family - b.family).map((r) => r.address)
}

export interface SafeResponse {
  finalUrl: string
  status: number
  statusText: string
  headers: Record<string, string>
  rawBytes: number
  truncated: boolean
  /** Decoded body text (empty for HEAD / when body was not requested). */
  text: string
  /** Body size after content-encoding is removed. */
  decodedBytes: number
  redirectChain: Array<{ url: string; status: number }>
  durationMs: number
}

interface RawResponse {
  status: number
  statusText: string
  headers: Record<string, string>
  body: Buffer
  truncated: boolean
}

function requestOnce(
  url: URL,
  ip: string,
  opts: { method: string; headers: Record<string, string>; maxBytes: number; timeoutMs: number },
): Promise<RawResponse> {
  return new Promise((resolve, reject) => {
    const isHttps = url.protocol === 'https:'
    const port = url.port ? Number(url.port) : isHttps ? 443 : 80
    const requestFn = isHttps ? https.request : http.request
    const req = requestFn(
      {
        host: ip,
        port,
        path: `${url.pathname}${url.search}`,
        method: opts.method,
        headers: { Host: url.host, Connection: 'close', ...opts.headers },
        timeout: opts.timeoutMs,
        ...(isHttps
          ? {
              servername: url.hostname,
              rejectUnauthorized: true,
              checkServerIdentity: (_host: string, cert: tls.PeerCertificate) =>
                tls.checkServerIdentity(url.hostname, cert),
            }
          : {}),
      } as https.RequestOptions,
      (res) => {
        const headers: Record<string, string> = {}
        for (const [key, value] of Object.entries(res.headers)) {
          headers[key] = Array.isArray(value) ? value.join(', ') : value || ''
        }
        const chunks: Buffer[] = []
        let received = 0
        let truncated = false
        res.on('data', (chunk: Buffer) => {
          received += chunk.length
          if (received <= opts.maxBytes) {
            chunks.push(chunk)
          } else if (!truncated) {
            truncated = true
            chunks.push(chunk.subarray(0, Math.max(0, opts.maxBytes - (received - chunk.length))))
            res.destroy()
          }
        })
        const done = () =>
          resolve({
            status: res.statusCode || 0,
            statusText: res.statusMessage || '',
            headers,
            body: Buffer.concat(chunks),
            truncated,
          })
        res.on('end', done)
        res.on('close', done)
        res.on('error', done)
      },
    )
    req.on('timeout', () => {
      req.destroy(new SafeFetchError(`Timed out after ${Math.round(opts.timeoutMs / 1000)}s waiting for ${url.hostname}.`, 504))
    })
    req.on('error', (err: NodeJS.ErrnoException) => {
      if (err instanceof SafeFetchError) return reject(err)
      const reason =
        err.code === 'ECONNREFUSED'
          ? `${url.hostname} refused the connection.`
          : err.code === 'ENOTFOUND' || err.code === 'EAI_AGAIN'
            ? `Could not resolve ${url.hostname}.`
            : err.message && /certificate|self.signed|unable to verify/i.test(err.message)
              ? `TLS certificate problem at ${url.hostname}: ${err.message}`
              : `Could not fetch ${url.hostname}${err.code ? ` (${err.code})` : ''}.`
      reject(new SafeFetchError(reason, 502))
    })
    req.end()
  })
}

function decodeBody(
  body: Buffer,
  headers: Record<string, string>,
  maxBytes: number,
): { text: string; bytes: number } {
  let buffer = body
  const encoding = (headers['content-encoding'] || '').toLowerCase()
  try {
    if (encoding.includes('br')) buffer = zlib.brotliDecompressSync(body, { maxOutputLength: maxBytes })
    else if (encoding.includes('gzip')) buffer = zlib.gunzipSync(body, { maxOutputLength: maxBytes })
    else if (encoding.includes('deflate')) buffer = zlib.inflateSync(body, { maxOutputLength: maxBytes })
  } catch {
    // Truncated or mislabelled body: fall back to the raw bytes as text.
    buffer = body
  }
  const charset = (headers['content-type'] || '').match(/charset=([\w-]+)/i)?.[1]
  try {
    return { text: new TextDecoder(charset || 'utf-8').decode(buffer), bytes: buffer.length }
  } catch {
    return { text: buffer.toString('utf-8'), bytes: buffer.length }
  }
}

export interface SafeFetchOptions {
  method?: 'GET' | 'HEAD'
  headers?: Record<string, string>
  maxBytes?: number
  timeoutMs?: number
  maxRedirects?: number
  /** Decode gzip/br/deflate bodies to text (default true). */
  decode?: boolean
}

const DEFAULT_HEADERS = {
  'User-Agent': 'WebToolkitPro-Checker/1.0 (+https://wtkpro.site)',
  Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
  'Accept-Encoding': 'gzip, deflate, br',
}

export async function safeFetch(input: string, opts: SafeFetchOptions = {}): Promise<SafeResponse> {
  const started = Date.now()
  const maxBytes = opts.maxBytes ?? 1_500_000
  const timeoutMs = opts.timeoutMs ?? 10_000
  const maxRedirects = opts.maxRedirects ?? 5
  let method = opts.method ?? 'GET'
  let url = normalizeUrl(input)
  const redirectChain: Array<{ url: string; status: number }> = []

  for (let hop = 0; hop <= maxRedirects; hop++) {
    const ips = await resolvePublicIps(url.hostname)
    let raw: RawResponse | null = null
    let lastError: unknown = null
    for (const ip of ips.slice(0, 3)) {
      try {
        raw = await requestOnce(url, ip, {
          method,
          headers: { ...DEFAULT_HEADERS, ...opts.headers },
          maxBytes,
          timeoutMs,
        })
        break
      } catch (err) {
        lastError = err
        // Only connection-level failures are worth retrying on another IP.
        if (err instanceof SafeFetchError && err.status !== 502) throw err
      }
    }
    if (!raw) throw lastError
    const location = raw.headers['location']
    if ([301, 302, 303, 307, 308].includes(raw.status) && location) {
      redirectChain.push({ url: url.toString(), status: raw.status })
      if (hop === maxRedirects) {
        throw new SafeFetchError(`Too many redirects (more than ${maxRedirects}).`, 502)
      }
      if (raw.status === 303) method = 'GET'
      url = normalizeUrl(new URL(location, url).toString())
      continue
    }
    return {
      finalUrl: url.toString(),
      status: raw.status,
      statusText: raw.statusText,
      headers: raw.headers,
      rawBytes: raw.body.length,
      truncated: raw.truncated,
      ...(() => {
        if (method === 'HEAD') return { text: '', decodedBytes: 0 }
        const decoded = decodeBody(raw.body, raw.headers, maxBytes * 4)
        return { text: opts.decode === false ? '' : decoded.text, decodedBytes: decoded.bytes }
      })(),
      redirectChain,
      durationMs: Date.now() - started,
    }
  }
  throw new SafeFetchError('Too many redirects.', 502)
}

export interface TlsInfo {
  hostname: string
  authorized: boolean
  authorizationError: string | null
  hostnameMatches: boolean
  protocol: string | null
  cipher: string | null
  tls12: boolean
  tls13: boolean
  subject: Record<string, string>
  issuer: Record<string, string>
  subjectAltName: string | null
  validFrom: string
  validTo: string
  daysLeft: number
  expired: boolean
  serialNumber: string
  fingerprint256: string
  keyBits: number | null
  chain: Array<{ subject: string; issuer: string; validTo: string }>
}

function tlsConnect(
  hostname: string,
  ip: string,
  versions: { minVersion?: tls.SecureVersion; maxVersion?: tls.SecureVersion },
  timeoutMs: number,
): Promise<tls.TLSSocket> {
  return new Promise((resolve, reject) => {
    const socket = tls.connect(
      {
        host: ip,
        port: 443,
        servername: hostname,
        rejectUnauthorized: false, // we report validity ourselves, incl. bad certs
        ALPNProtocols: ['http/1.1'],
        timeout: timeoutMs,
        ...versions,
      },
      () => resolve(socket),
    )
    socket.on('timeout', () => {
      socket.destroy()
      reject(new SafeFetchError(`TLS handshake with ${hostname} timed out.`, 504))
    })
    socket.on('error', (err: NodeJS.ErrnoException) => {
      reject(
        new SafeFetchError(
          err.code === 'ECONNREFUSED'
            ? `${hostname} refused a TLS connection on port 443 — it may not serve HTTPS.`
            : `TLS handshake with ${hostname} failed${err.code ? ` (${err.code})` : ''}.`,
          502,
        ),
      )
    })
  })
}

async function probeTlsVersion(hostname: string, ip: string, version: tls.SecureVersion): Promise<boolean> {
  try {
    const socket = await tlsConnect(hostname, ip, { minVersion: version, maxVersion: version }, 6000)
    socket.destroy()
    return true
  } catch {
    return false
  }
}

function nameToRecord(name: tls.Certificate | undefined): Record<string, string> {
  const out: Record<string, string> = {}
  if (!name) return out
  for (const [key, value] of Object.entries(name as unknown as Record<string, unknown>)) {
    if (typeof value === 'string') out[key] = value
    else if (Array.isArray(value)) out[key] = value.filter((v) => typeof v === 'string').join(', ')
  }
  return out
}

export async function checkTls(input: string): Promise<TlsInfo> {
  const hostname = normalizeDomain(input)
  const ips = await resolvePublicIps(hostname)
  let socket: tls.TLSSocket | null = null
  let lastError: unknown = null
  for (const ip of ips.slice(0, 3)) {
    try {
      socket = await tlsConnect(hostname, ip, {}, 10_000)
      break
    } catch (err) {
      lastError = err
    }
  }
  if (!socket) throw lastError
  try {
    const cert = socket.getPeerCertificate(true)
    if (!cert || !cert.valid_to) {
      throw new SafeFetchError(`${hostname} did not present a certificate.`, 502)
    }
    const identityError = tls.checkServerIdentity(hostname, cert)
    const validTo = new Date(cert.valid_to)
    const validFrom = new Date(cert.valid_from)
    const daysLeft = Math.floor((validTo.getTime() - Date.now()) / 86_400_000)

    const chain: TlsInfo['chain'] = []
    let current: tls.DetailedPeerCertificate | undefined = cert
    const seen = new Set<string>()
    while (current && chain.length < 10) {
      const subject = nameToRecord(current.subject)
      const issuer = nameToRecord(current.issuer)
      chain.push({
        subject: subject.CN || subject.O || '(no common name)',
        issuer: issuer.CN || issuer.O || '(no common name)',
        validTo: new Date(current.valid_to).toISOString(),
      })
      const fingerprint = current.fingerprint256 || ''
      if (seen.has(fingerprint)) break
      seen.add(fingerprint)
      const next: tls.DetailedPeerCertificate | undefined = current.issuerCertificate
      if (!next || next === current) break
      current = next
    }

    const [tls13, tls12] = [
      await probeTlsVersion(hostname, ips[0], 'TLSv1.3'),
      await probeTlsVersion(hostname, ips[0], 'TLSv1.2'),
    ]

    return {
      hostname,
      authorized: socket.authorized,
      authorizationError: socket.authorizationError ? String(socket.authorizationError) : null,
      hostnameMatches: !identityError,
      protocol: socket.getProtocol(),
      cipher: socket.getCipher()?.name || null,
      tls12,
      tls13,
      subject: nameToRecord(cert.subject),
      issuer: nameToRecord(cert.issuer),
      subjectAltName: cert.subjectaltname || null,
      validFrom: validFrom.toISOString(),
      validTo: validTo.toISOString(),
      daysLeft,
      expired: daysLeft < 0,
      serialNumber: cert.serialNumber || '',
      fingerprint256: cert.fingerprint256 || '',
      keyBits: typeof cert.bits === 'number' ? cert.bits : null,
      chain,
    }
  } finally {
    socket.destroy()
  }
}

/**
 * Best-effort per-IP rate limit (in-memory; serverless instances each keep
 * their own window, so this blunts bursts rather than guaranteeing a cap).
 */
const hits = new Map<string, number[]>()
export function rateLimited(req: { headers: Headers }, key: string, limit = 30, windowMs = 60_000): boolean {
  const ip = (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim()
  const mapKey = `${key}:${ip}`
  const now = Date.now()
  const recent = (hits.get(mapKey) || []).filter((t) => now - t < windowMs)
  recent.push(now)
  hits.set(mapKey, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > limit
}

export function errorResponse(err: unknown): { error: string; status: number } {
  if (err instanceof SafeFetchError) return { error: err.message, status: err.status }
  return { error: 'The check could not be completed. Please try again.', status: 500 }
}
