import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-sm border border-transparent text-sm font-semibold whitespace-nowrap transition-[filter,background-color,border-color,color,box-shadow] outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-linear-to-b from-moss to-moss-deep text-mint shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] hover:brightness-110 active:brightness-95',
        secondary:
          'bg-linear-to-b from-azure to-azure-deep text-heading shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] hover:brightness-110 active:brightness-95',
        steam:
          'bg-steam text-heading shadow-[inset_0_1px_0_rgb(255_255_255/0.2)] hover:brightness-110 active:brightness-95',
        outline:
          'border-input/70 bg-transparent text-foreground hover:border-azure hover:bg-steel/60 hover:text-heading',
        ghost: 'text-mist hover:bg-steel/60 hover:text-heading',
        destructive: 'bg-destructive/15 text-destructive hover:bg-destructive/25',
        link: 'text-steam underline-offset-4 hover:text-azure hover:underline',
      },
      size: {
        default: 'h-9 px-4',
        xs: 'h-6 gap-1 px-2 text-xs',
        sm: 'h-8 gap-1.5 px-3 text-[0.8rem]',
        lg: 'h-11 px-5 text-base',
        icon: 'size-9',
        'icon-xs': 'size-6 [&_svg:not([class*="size-"])]:size-3',
        'icon-sm': 'size-8',
        'icon-lg': 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
