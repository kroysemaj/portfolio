import { cn } from '@/lib/utils'
import { type LucideIcon, type LucideProps } from 'lucide-react'

export interface IconProps extends Omit<LucideProps, 'ref'> {
  /** The Lucide icon component to render */
  icon: LucideIcon
  /** Size preset */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  /** Apply muted color */
  muted?: boolean
}

const sizeClasses = {
  xs: 'h-3 w-3',     // 12px
  sm: 'h-4 w-4',     // 16px
  md: 'h-5 w-5',     // 20px
  lg: 'h-6 w-6',     // 24px
  xl: 'h-8 w-8',     // 32px
}

export function Icon({
  icon: IconComponent,
  size = 'md',
  muted = false,
  className,
  ...props
}: IconProps) {
  return (
    <IconComponent
      className={cn(
        sizeClasses[size],
        muted && 'text-muted-foreground',
        className
      )}
      aria-hidden="true"
      {...props}
    />
  )
}
