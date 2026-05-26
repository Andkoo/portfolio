'use client'

import { useState, useCallback, useEffect } from 'react'

import useMemoDeps from './useMemoDeps'

type InNextFrameOption = 'setTrue' | 'setFalse' | 'toggle' | 'setSpecific'

type Options = {
  initialValue?: boolean
  duration?: number
  inNextFrame?: boolean | InNextFrameOption[]
}

type UseToggle = {
  value: boolean
  setTrue: () => void
  setFalse: () => void
  toggle: () => void
  setSpecific: (value: boolean) => void
}

export default function useToggle(options?: Options): UseToggle {
  const [
    value,
    setValue,
  ] = useState<boolean>(!!options?.initialValue)

  const { options: optionsMemoDep } = useMemoDeps({ options })

  const setTrue = useCallback(() => {
    if (options?.inNextFrame) {
      if (
        Array.isArray(options.inNextFrame) &&
        options.inNextFrame.includes('setTrue')
      ) {
        requestAnimationFrame(() => {
          setValue(true)
        })
      } else {
        setValue(true)
      }
    } else {
      setValue(true)
    }
  }, [
    optionsMemoDep,
  ])

  const setFalse = useCallback(() => {
    if (options?.inNextFrame) {
      if (
        Array.isArray(options.inNextFrame) &&
        options.inNextFrame.includes('setFalse')
      ) {
        requestAnimationFrame(() => {
          setValue(false)
        })
      } else {
        setValue(false)
      }
    } else {
      setValue(false)
    }
  }, [
    optionsMemoDep,
  ])

  const toggle = useCallback(() => {
    if (options?.inNextFrame) {
      if (
        Array.isArray(options.inNextFrame) &&
        options.inNextFrame.includes('toggle')
      ) {
        requestAnimationFrame(() => {
          setValue((prev) => !prev)
        })
      } else {
        setValue((prev) => !prev)
      }
    } else {
      setValue((prev) => !prev)
    }
  }, [
    optionsMemoDep,
  ])

  const setSpecific = useCallback(
    (value: boolean) => {
      if (options?.inNextFrame) {
        if (
          Array.isArray(options.inNextFrame) &&
          options.inNextFrame.includes('setSpecific')
        ) {
          requestAnimationFrame(() => {
            setValue(value)
          })
        } else {
          setValue(value)
        }
      } else {
        setValue(value)
      }
    },
    [
      optionsMemoDep,
    ]
  )

  useEffect(() => {
    let timeout: NodeJS.Timeout

    if (value && options?.duration) {
      timeout = setTimeout(setFalse, options.duration)
    }

    return () => timeout && clearTimeout(timeout)
  }, [
    value,
    optionsMemoDep,
  ])

  return { value, setTrue, setFalse, toggle, setSpecific }
}
