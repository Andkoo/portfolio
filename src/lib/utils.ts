import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMergeExtended = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'heading1',
            'heading2',
            'heading3',
            'heading4',
            'heading5',
            'body-lg',
            'body',
            'body-sm',
            'label',
          ],
        },
      ],
    },
  },
})

export function cn(...classes: ClassValue[]) {
  return twMergeExtended(clsx(classes))
}
