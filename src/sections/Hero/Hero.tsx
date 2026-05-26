'use client'

import { useRef } from 'react'
import { circIn, motion, useScroll, useTransform } from 'motion/react'

import { Box, Container, SplitType, Text } from '~/components/ui'
import { useLenis, useToggle } from '~/hooks'

function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null)

  const { lenis, scrollRoot } = useLenis()

  const { value: shouldShake, setTrue: shake } = useToggle({
    duration: 150,
  })

  const { scrollYProgress } = useScroll({
    container: scrollRoot,
    target: wrapperRef,
    offset: [
      'start start',
      'end end',
    ],
  })

  const foregroundScale = useTransform(
    scrollYProgress,
    [
      0,
      1,
    ],
    [
      1,
      100,
    ],
    {
      ease: circIn,
    }
  )
  const foregroundX = useTransform(
    scrollYProgress,
    [
      0,
      1,
    ],
    [
      0,
      5100,
    ],
    {
      ease: circIn,
    }
  )
  const foregroundY = useTransform(
    scrollYProgress,
    [
      0,
      1,
    ],
    [
      '0%',
      '-1850%',
    ],
    {
      ease: circIn,
    }
  )
  const foregroundOpacity = useTransform(
    scrollYProgress,
    [
      0.65,
      0.85,
      1,
    ],
    [
      0,
      1,
      1,
    ]
  )
  const backgroundScale = useTransform(
    scrollYProgress,
    [
      0,
      1,
    ],
    [
      1,
      0.75,
    ],
    {
      ease: circIn,
    }
  )
  const backgroundOpacity = useTransform(
    scrollYProgress,
    [
      0,
      0.5,
      1,
    ],
    [
      1,
      0.5,
      0.5,
    ]
  )

  return (
    <Box ref={wrapperRef} className="relative h-[300svh]">
      <motion.div
        className="bg-foreground absolute inset-0 z-10"
        style={{
          opacity: foregroundOpacity,
        }}
      />
      <Box asChild className="w-vw sticky top-0 h-svh justify-center">
        <motion.div
          animate={
            shouldShake
              ? {
                  x: [
                    0,
                    -7,
                    5,
                    -4,
                    6,
                    -3,
                    2,
                    -5,
                    3,
                    -1,
                    0,
                    0,
                    -7,
                    5,
                    -4,
                    6,
                    -3,
                    2,
                    -5,
                    3,
                    -1,
                    0,
                  ],
                  y: [
                    0,
                    3,
                    -4,
                    0,
                    5,
                    -3,
                    4,
                    -2,
                    3,
                    -4,
                    2,
                    -1,
                    1,
                    0,
                    5,
                    -3,
                    0,
                  ],
                  rotate: [
                    0,
                    -0.8,
                    0.6,
                    -0.5,
                    0.7,
                    -0.3,
                    0.4,
                    -0.6,
                    0.2,
                    -0.1,
                    0,
                    0,
                    -0.8,
                    0.6,
                    -0.5,
                    0.7,
                    -0.3,
                    0.4,
                    -0.6,
                    0.2,
                    -0.1,
                    0,
                  ],
                }
              : {
                  x: [
                    0,
                    2.6,
                    1.5,
                    -2.4,
                    -0.6,
                    3.0,
                    -1.4,
                    -2.8,
                    1.0,
                    2.9,
                    -1.8,
                    0.4,
                    -3.0,
                    2.2,
                    -0.5,
                    2.7,
                    -2.1,
                    0.8,
                    -1.6,
                    2.9,
                    0,
                  ],
                  y: [
                    0,
                    1.2,
                    -2.6,
                    -1.0,
                    2.9,
                    0.6,
                    -2.0,
                    2.7,
                    -0.4,
                    -2.4,
                    3.0,
                    -1.8,
                    0.7,
                    -2.8,
                    2.1,
                    -1.2,
                    0,
                  ],
                  rotate: [
                    0,
                    0.35,
                    -0.25,
                    0.45,
                    -0.15,
                    0.4,
                    -0.5,
                    0.2,
                    -0.3,
                    0.42,
                    -0.22,
                    0.28,
                    -0.38,
                    0.15,
                    -0.45,
                    0.25,
                    -0.18,
                    0.32,
                    0,
                  ],
                }
          }
          transition={
            shouldShake
              ? {
                  duration: 0.15,
                  ease: 'easeInOut',
                }
              : {
                  duration: 30,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatType: 'mirror',
                }
          }
          className="scale-105"
        >
          <motion.img
            src="https://plus.unsplash.com/premium_photo-1668017179071-2d0d1b3c9066?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="fixed"
            style={{
              scale: backgroundScale,
              opacity: backgroundOpacity,
            }}
          />
          <Box className="h-full w-full justify-center overflow-hidden">
            <Container className="items-center justify-center py-20">
              <motion.h1
                className="text-foreground text-center"
                style={{
                  scale: foregroundScale,
                  x: foregroundX,
                  y: foregroundY,
                }}
              >
                <Text
                  variant="bodyLarge"
                  className="flex items-baseline justify-center gap-4 text-[48px] font-thin"
                >
                  <motion.div
                    animate={{
                      opacity: [
                        0,
                        1,
                      ],
                      scale: [
                        20,
                        1,
                      ],
                    }}
                    transition={{
                      opacity: {
                        duration: 0.2,
                      },
                      scale: {
                        duration: 0.2,
                        ease: 'easeIn',
                      },
                    }}
                    onAnimationComplete={() => {
                      shake()
                    }}
                  >
                    code
                  </motion.div>
                  <motion.div
                    animate={{
                      opacity: [
                        0,
                        1,
                      ],
                      scale: [
                        20,
                        1,
                      ],
                    }}
                    transition={{
                      opacity: {
                        delay: 0.6,
                        duration: 0.2,
                      },
                      scale: {
                        delay: 0.6,
                        duration: 0.2,
                        ease: 'easeIn',
                      },
                    }}
                    onAnimationComplete={() => {
                      shake()
                      lenis?.start()
                    }}
                  >
                    that
                  </motion.div>
                </Text>
                <Text
                  variant="heading1"
                  className="-mt-12 pl-8 text-[136px] leading-34"
                >
                  <SplitType text="moves." delay={1200} />
                </Text>
              </motion.h1>
            </Container>
          </Box>
        </motion.div>
      </Box>
    </Box>
  )
}

export default Hero
