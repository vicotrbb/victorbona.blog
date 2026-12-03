import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isbot } from 'isbot'
import { detectSource } from './app/lib/source-detection'
import { extractUtmParams } from './app/lib/utm-parser'
import { detectBrowserAndDevice } from './app/lib/device-detection'
import { pageViewsCounter } from './app/lib/metrics'

// Static asset extensions to exclude from tracking
const STATIC_EXTENSIONS = [
  '.js',
  '.css',
  '.ico',
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.svg',
  '.woff',
  '.woff2',
  '.ttf',
  '.eot',
  '.json',
  '.webp',
]

// Paths to exclude from page view tracking
const EXCLUDED_PATH_PREFIXES = [
  '/_next',
  '/api',
  '/metrics',
  '/health',
]

/**
 * Check if path should be excluded from tracking
 */
function shouldExclude(pathname: string): boolean {
  // Check excluded path prefixes
  for (const prefix of EXCLUDED_PATH_PREFIXES) {
    if (pathname.startsWith(prefix)) {
      return true
    }
  }

  // Check static file extensions
  const lowercasePath = pathname.toLowerCase()
  for (const ext of STATIC_EXTENSIONS) {
    if (lowercasePath.endsWith(ext)) {
      return true
    }
  }

  return false
}

/**
 * Normalize path: lowercase, remove trailing slash (except root)
 */
function normalizePath(pathname: string): string {
  let normalized = pathname.toLowerCase()

  // Remove trailing slash (but keep root '/')
  if (normalized.length > 1 && normalized.endsWith('/')) {
    normalized = normalized.slice(0, -1)
  }

  return normalized
}

/**
 * Derive content type from path pattern
 */
function getContentType(path: string): string {
  if (path.startsWith('/blog')) return 'blog'
  if (path.startsWith('/articles')) return 'article'
  if (path.startsWith('/projects')) return 'project'
  if (path.startsWith('/api')) return 'api'
  return 'page' // homepage, about, contact, etc.
}

// Views are counted here, not in the layout: reading request headers during render
// would make every page render on demand instead of being prerendered at build.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (shouldExclude(pathname)) {
    return NextResponse.next()
  }

  // Count document loads only. Client navigations and prefetches fetch RSC payloads.
  // An unknown slug is re-routed to the catch-all and passes here twice: x-url marks the second pass.
  if (!request.headers.has('rsc') && !request.headers.has('next-router-prefetch') && !request.headers.has('x-url')) {
    const path = normalizePath(pathname)
    const userAgent = request.headers.get('user-agent') || ''
    const { browser, device } = detectBrowserAndDevice(userAgent)
    const { utmSource, utmMedium } = extractUtmParams(request.nextUrl.searchParams)

    pageViewsCounter.inc({
      path,
      method: request.method,
      is_bot: isbot(userAgent) ? 'true' : 'false',
      content_type: getContentType(path),
      source: detectSource(request.headers.get('referer')),
      utm_source: utmSource,
      utm_medium: utmMedium,
      browser,
      device,
    })
  }

  // not-found.tsx reads the path from this header.
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-url', pathname)

  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
