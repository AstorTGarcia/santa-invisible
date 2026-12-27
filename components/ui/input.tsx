import * as React from 'react'
import { Input as InputPrimitive } from '@base-ui/react/input'
import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        'h-9 w-full min-w-0 rounded-sm border border-input/70 bg-well px-3 py-1 text-sm text-foreground shadow-[inset_0_1px_3px_rgb(0_0_0/0.45)] transition-colors outline-none placeholder:text-mist/60 focus-visible:border-steam focus-visible:ring-2 focus-visible:ring-steam/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/30 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground md:text-sm',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
