import { type VariantProps, cva } from 'class-variance-authority'

export const text = cva(null, {
  variants: {
    variant: {
      heading1: [
        'font-heading',
        'text-heading1',
        'font-bold',
      ],
      heading2: [
        'font-heading',
        'text-heading2',
        'font-bold',
      ],
      heading3: [
        'font-heading',
        'text-heading3',
        'font-semibold',
      ],
      heading4: [
        'font-heading',
        'text-heading4',
        'font-semibold',
      ],
      heading5: [
        'font-heading',
        'text-heading5',
        'font-medium',
      ],
      bodyLarge: [
        'font-sans',
        'text-body-lg',
        'font-normal',
      ],
      body: [
        'font-sans',
        'text-body',
        'font-normal',
      ],
      bodySmall: [
        'font-sans',
        'text-body-sm',
        'font-normal',
      ],
      label: [
        'font-sans',
        'text-label',
        'font-medium',
      ],
    },
    weight: {
      regular: [],
      medium: [],
      semibold: [],
      bold: [],
    },
  },
  compoundVariants: [
    {
      variant: [
        'bodyLarge',
        'body',
        'bodySmall',
      ],
      weight: 'medium',
      className: [
        'font-medium',
      ],
    },
  ],
  defaultVariants: {
    variant: 'body',
    weight: 'regular',
  },
})

export type TextVariants = VariantProps<typeof text>
