import { forwardRef } from 'react'
import { Slot as RadixSlot } from 'radix-ui'

import { cn } from '~/lib/utils'

import * as v from './variants'

type Props = React.HTMLProps<HTMLDivElement> & {
  variant: v.TextVariants['variant']
  weight?: v.TextVariants['weight']
  asChild?: boolean
  className?: string
}

function Text(
  { variant, weight, asChild, className, ...props }: Props,
  ref: React.ForwardedRef<HTMLDivElement>
) {
  const Comp = asChild ? RadixSlot.Root : 'div'

  return (
    <Comp
      {...props}
      ref={ref}
      className={cn(v.text({ variant, weight }), className)}
    />
  )
}

/**
 * @example
 * <Text asChild variant="body" weight="medium">
 *   <p>
 *     Paragraph with `body` text variant and `medium` weight override
 *   </p>
 * </Text>
 */
export default forwardRef(Text)
