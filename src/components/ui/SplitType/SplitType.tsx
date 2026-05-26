'use client'

import React, { useEffect, useRef } from 'react'
import { animate, stagger as staggerAnim, useInView } from 'motion/react'
import Split from 'split-type'

import { type MarginType } from '~/lib/motion'

import Box from '../Box'

type TSplitTypeProps = {
  // ReactElement is for <Trans /> from next-i18next
  text: React.ReactElement | string
  reveal?: 'words' | 'chars' | 'lines'
  delay?: number
  stagger?: number
  stiffness?: number
  damping?: number
  viewportAmount?: number | 'some' | 'all'
  viewportMargin?: MarginType
}

const SplitType = ({
  text,
  reveal = 'chars',
  delay = 0,
  stagger = 0.05,
  stiffness = 400,
  damping = 40,
  viewportAmount = 0.5,
  viewportMargin,
}: TSplitTypeProps) => {
  const ref = useRef<HTMLDivElement | null>(null)

  const isInView = useInView(ref, {
    amount: viewportAmount,
    once: true,
    margin: viewportMargin,
  })

  useEffect(() => {
    if (!isInView) return

    if (ref?.current) {
      const splitted = Split.create(ref.current)

      // Wrap lines so we can apply overflow: hidden
      document.querySelectorAll('.line').forEach((item) => {
        const wrapper = document.createElement('div')
        wrapper.classList.add('line-wrapper')

        if (!item.parentNode) return

        item.parentNode.insertBefore(wrapper, item)

        wrapper.appendChild(item)
      })

      setTimeout(() => {
        if (!reveal) return
        if (!splitted[reveal]) return

        animate(
          splitted[reveal] as HTMLElement[],
          {
            y: [
              '100%',
              '0%',
            ],
            visibility: 'visible',
          },
          {
            delay: staggerAnim(stagger),
            type: 'spring',
            stiffness,
            damping,
          }
        )
      }, delay)
    } else {
      console.error("SplitType: Can't split text: ", text)
    }
  }, [
    isInView,
  ])

  return (
    <Box
      ref={ref}
      className="block [&_.char]:text-inherit [&_.line-wrapper]:overflow-hidden"
      style={{
        visibility: 'hidden',
      }}
    >
      {text}
    </Box>
  )
}

export default React.memo(SplitType)
