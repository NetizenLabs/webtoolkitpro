import { NextRequest, NextResponse } from 'next/server'
import { checkTls, errorResponse, rateLimited } from '@/lib/safe-fetch'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function GET(request: NextRequest) {
  if (rateLimited(request, 'ssl-check')) {
    return NextResponse.json({ error: 'Too many checks — wait a minute and try again.' }, { status: 429 })
  }
  const domain = request.nextUrl.searchParams.get('domain') || ''
  try {
    const result = await checkTls(domain)
    return NextResponse.json(result)
  } catch (err) {
    const { error, status } = errorResponse(err)
    return NextResponse.json({ error }, { status })
  }
}
