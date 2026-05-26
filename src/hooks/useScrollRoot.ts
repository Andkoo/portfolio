'use client'

import { useEffect, useRef } from 'react'

export default function useScrollRoot() {
  const scrollerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scroller = document.querySelector('[data-radix-scroll-area-viewport]')

    if (scroller) {
      scrollerRef.current = scroller as HTMLDivElement
    }
  }, [])

  return { scrollRoot: scrollerRef }
}
