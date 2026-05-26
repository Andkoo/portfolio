import { forwardRef } from 'react'
import { Slot as RadixSlot } from 'radix-ui'

import { cn } from '~/lib/utils'

function Box(
  {
    asChild,
    className,
    ...props
  }: React.ComponentProps<'div'> & {
    asChild?: boolean
  },
  ref: React.ForwardedRef<HTMLDivElement>
) {
  const Comp = asChild ? RadixSlot.Root : 'div'

  return (
    <Comp
      {...props}
      ref={ref}
      className={cn('relative flex flex-col', className)}
    />
  )
}

/**
 * @example
 * <Box asChild className="px-2 py-3 rounded-lg bg-muted gap-3">
 *   <p>
 *     <Box>Paragraph with</Box>
 *     <Box>column flexbox</Box>
 *     <Box>and relative positioning</Box>
 *   </p>
 * </Box>
 */
export default forwardRef(Box)
