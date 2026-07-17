import { useState } from 'react'
import { defaultLinks } from './config'

const STORAGE_KEY = 'rivr-dashboard-links'

function load(): Record<string, string> {
  try {
    const overrides = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    return { ...defaultLinks, ...overrides }
  } catch {
    return { ...defaultLinks }
  }
}

/** Normaliseer een geplakte URL (voegt https:// toe indien nodig). */
export function normalizeUrl(raw: string): string {
  const url = raw.trim()
  if (!url) return ''
  if (/^https?:\/\//i.test(url)) return url
  return `https://${url}`
}

export function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export function useLinks() {
  const [links, setLinks] = useState<Record<string, string>>(load)

  function setLink(key: string, rawUrl: string) {
    const url = normalizeUrl(rawUrl)
    setLinks((prev) => {
      const next = { ...prev, [key]: url }
      const overrides = Object.fromEntries(
        Object.entries(next).filter(([k, v]) => v !== (defaultLinks[k] ?? '')),
      )
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides))
      return next
    })
  }

  return { links, setLink }
}
