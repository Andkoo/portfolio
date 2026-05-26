'use client'

import { createContext, useEffect, useState, useRef } from 'react'
import Lenis from 'lenis'

import type { LenisOptions } from 'lenis'
import { useScrollRoot } from '~/hooks'

export const LenisContext = createContext<{
  lenis: Lenis | null
  scrollRoot: React.MutableRefObject<HTMLDivElement | null>
}>({
  lenis: null,
  scrollRoot: { current: null },
})

export function LenisProvider({
  children,
  options = {},
}: {
  children: React.ReactNode
  options?: LenisOptions
}) {
  const [
    lenis,
    setLenis,
  ] = useState<Lenis | null>(null)
  const optionsRef = useRef(options)

  const { scrollRoot } = useScrollRoot()

  useEffect(() => {
    optionsRef.current = options
  }, [
    options,
  ])

  useEffect(() => {
    if (!scrollRoot.current) return

    const lenisInstance = new Lenis({
      wrapper: scrollRoot.current,
      content: scrollRoot.current.children[0] as HTMLElement,
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      infinite: false,
      anchors: true,
      syncTouch: false, // Better mobile performance
      ...optionsRef.current,
    })

    lenisInstance.stop()

    setLenis(lenisInstance)

    return () => {
      lenisInstance.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <LenisContext.Provider value={{ lenis, scrollRoot }}>
      {children}
    </LenisContext.Provider>
  )
}
