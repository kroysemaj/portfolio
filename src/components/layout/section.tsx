import { cn } from '@/lib/utils'

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** HTML element to render */
  as?: 'section' | 'article' | 'aside' | 'div'
  /** Vertical padding size */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  /** Background variant */
  background?: 'default' | 'muted' | 'card'
}

const paddingClasses = {
  none: '',
  sm: 'py-8 sm:py-12',
  md: 'py-12 sm:py-16',
  lg: 'py-16 sm:py-20',
  xl: 'py-20 sm:py-24',
}

const backgroundClasses = {
  default: 'bg-background',
  muted: 'bg-muted',
  card: 'bg-card',
}

export function Section({
  as: Component = 'section',
  padding = 'lg',
  background = 'default',
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <Component
      className={cn(
        paddingClasses[padding],
        backgroundClasses[background],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
