import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'new' | 'bestseller' | 'featured' | 'presale' | 'default'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variantClasses = {
    new: 'bg-green-500 text-white',
    bestseller: 'bg-orange-500 text-white',
    featured: 'bg-blue-600 text-white',
    presale: 'bg-purple-600 text-white',
    default: 'bg-gray-100 text-gray-800',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
