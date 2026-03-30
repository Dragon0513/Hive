import * as React from 'react'

import { cn } from '@/lib/utils'

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<'textarea'>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        'flex min-h-[120px] w-full clip-chamfer-sm border border-hive-gold/15 bg-hive-navy3/80 px-4 py-3 font-sans text-sm text-hive-text placeholder:text-hive-muted/70 focus-visible:border-hive-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hive-gold/20 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = 'Textarea'

export { Textarea }
