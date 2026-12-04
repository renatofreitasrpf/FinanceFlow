import { useEffect } from 'react'
import { buildPageMetadata, type PageMetadata } from '../constants/seo'
import type { Page } from '../constants/routes'

function upsertMeta(
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function applyMetadata({ title, description, type, url, image }: PageMetadata) {
  document.title = title

  upsertMeta('name', 'description', description)
  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:type', type)
  upsertMeta('property', 'og:url', url)
  upsertMeta('property', 'og:image', image)
}

export function useOpenGraph(page: Page) {
  useEffect(() => {
    applyMetadata(buildPageMetadata(page))
  }, [page])
}
