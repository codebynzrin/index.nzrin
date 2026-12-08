import { useEffect } from 'react'

import { BRAND } from '../content/site'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${BRAND.fullName}` : `${BRAND.fullName}: ${BRAND.tagline}`
  }, [title])
}
