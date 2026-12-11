import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const TYPE_STYLE_CLASSES = [
  'heading-h1',
  'heading-h2',
  'heading-h3',
  'heading-h4',
  'heading-h5',
  'heading-h6',
  'copy-body-lg',
  'copy-body',
  'copy-body-sm',
  'copy-body-xsm',
  'copy-label',
]

const RADIUS_KEYS = ['50', '100', '200', 'none', 'round']

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: TYPE_STYLE_CLASSES,
      radius: RADIUS_KEYS,
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
