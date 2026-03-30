import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.12em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground clip-chamfer px-8 py-3.5 hover:bg-[#ffc040] hover:shadow-[0_0_30px_rgba(240,160,32,0.5)]',
        outline:
          'border border-hive-gold/40 bg-transparent text-hive-gold clip-chamfer px-8 py-3.5 hover:bg-[rgba(240,160,32,0.15)] hover:border-hive-gold',
        ghost: 'text-hive-muted hover:text-hive-gold',
        link: 'text-hive-teal underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-8 py-3.5',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-12 px-10',
        icon: 'size-10 clip-chamfer-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
