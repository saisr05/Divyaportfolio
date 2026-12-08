import { useEffect, useState } from 'react'

/**
 * Checks whether a static file exists. Vite's dev server and many hosts fall back to
 * index.html for unknown paths, so we also verify the content type matches `type`.
 * Returns: null while checking, true if the file exists, false otherwise.
 */
export function useAssetExists(url, type) {
  const [exists, setExists] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || ''
        if (!cancelled) setExists(res.ok && contentType.includes(type))
      })
      .catch(() => {
        if (!cancelled) setExists(false)
      })
    return () => {
      cancelled = true
    }
  }, [url, type])

  return exists
}
