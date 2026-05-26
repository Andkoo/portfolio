import { type Metadata } from 'next'
import { Poppins, Outfit } from 'next/font/google'

import { LenisProvider } from '~/context/lenis'
import { Box, ScrollArea } from '~/components/ui'
import { cn } from '~/lib/utils'

import 'lenis/dist/lenis.css'
import '~/styles/globals.css'

const outfit = Outfit({
  weight: [
    '500',
    '600',
    '700',
  ],
  subsets: [
    'latin-ext',
  ],
  variable: '--font-heading',
})

const poppins = Poppins({
  weight: [
    '100',
    '400',
    '500',
  ],
  subsets: [
    'latin-ext',
  ],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Andrej Mikulička - Developer Portfolio',
  description: 'Fullstack developer building for web, desktop, and mobile.',
  icons: [
    { rel: 'icon', url: '/favicon.ico' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn('dark font-sans', poppins.variable, outfit.variable)}
    >
      <body>
        <LenisProvider>
          <Box asChild className="relative flex flex-col">
            <main>
              <ScrollArea className="h-svh">{children}</ScrollArea>
            </main>
          </Box>
        </LenisProvider>
      </body>
    </html>
  )
}
