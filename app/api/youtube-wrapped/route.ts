import { NextResponse } from 'next/server'
import {
  getYoutubeWrapped,
  parseChannelInput,
  YoutubeWrappedError,
} from '@/lib/youtube-wrapped'

export const runtime = 'nodejs'

/**
 * GET /api/youtube-wrapped?channel=<@handle | youtube URL | UC channel ID>
 *
 * No OAuth. Uses the YouTube Data API v3 when YOUTUBE_API_KEY is set,
 * otherwise falls back to parsing the public channel page + RSS feed
 * (see lib/youtube-wrapped.ts). Response shape: YoutubeWrappedResponse.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const parsed = parseChannelInput(searchParams.get('channel'))

  if (parsed.kind === 'invalid') {
    return NextResponse.json(
      { error: parsed.error },
      { status: 400, headers: { 'Cache-Control': 'no-store' } },
    )
  }

  try {
    const data = await getYoutubeWrapped(parsed)
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    })
  } catch (error) {
    if (error instanceof YoutubeWrappedError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status, headers: { 'Cache-Control': 'no-store' } },
      )
    }
    console.error('YouTube Wrapped error:', error)
    return NextResponse.json(
      { error: 'Something went wrong building this Wrapped. Please try again.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
