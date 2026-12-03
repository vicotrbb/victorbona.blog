import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { httpRequestsCounter } from '../lib/metrics'

function getContentType(path: string): string {
  if (path.startsWith('/blog')) return 'blog'
  if (path.startsWith('/articles')) return 'article'
  if (path.startsWith('/projects')) return 'project'
  if (path.startsWith('/api')) return 'api'
  return 'page'
}

// Every path no other route matches lands here. The 404 is counted here and not in
// not-found.tsx: reading request headers there made every page render on demand.
export default async function Missing() {
  const path = (await headers()).get('x-url') || '/not_found'

  httpRequestsCounter.inc({
    path,
    method: 'GET',
    status_code: '404',
    content_type: getContentType(path),
  })

  notFound()
}
