import { forwardRef } from 'react'
import { Slot as RadixSlot } from 'radix-ui'

import { cn } from '~/lib/utils'

function Container(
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
      className={cn('relative container flex flex-col self-center', className)}
    />
  )
}

/**
 * @example
 * <Container asChild className="px-2 py-3 rounded-lg bg-muted gap-3">
 *   <Box>
 *     <Box>Item 1</Box>
 *     <Box>Item 2</Box>
 *     <Box>Item 3</Box>
 *   </Box>
 * </Container>
 */
export default forwardRef(Container)
