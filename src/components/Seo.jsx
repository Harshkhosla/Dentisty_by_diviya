import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getSeo } from '../seo.js'

function upsert(selector, tag, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(tag)
    document.head.append(el)
  }
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value)
}

/**
 * Pages are pre-rendered with their own <head> (see scripts/prerender.js).
 * This keeps the tags right when a visitor moves between pages without a reload.
 */
export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const seo = getSeo(pathname)
    document.title = seo.title
    upsert('meta[name="description"]', 'meta', { name: 'description', content: seo.description })
    upsert('meta[name="robots"]', 'meta', {
      name: 'robots',
      content: seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    })
    if (seo.url) upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: seo.url })
    else document.head.querySelector('link[rel="canonical"]')?.remove()
  }, [pathname])
  return null
}
