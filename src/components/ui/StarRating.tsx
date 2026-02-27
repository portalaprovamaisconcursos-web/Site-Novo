import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: number
  showValue?: boolean
  className?: string
}

export function StarRating({ 
  rating, 
  maxRating = 5, 
  size = 16, 
  showValue = false,
  className = ''
}: StarRatingProps) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {Array.from({ length: maxRating }).map((_, index) => {
        const isFilled = index < Math.floor(rating)
        const isHalf = index < rating && index >= Math.floor(rating)

        return (
          <div key={index} className="relative">
            <Star
              size={size}
              className={`${
                isFilled ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
              }`}
            />
            {isHalf && (
              <div className="absolute top-0 left-0 overflow-hidden" style={{ width: '50%' }}>
                <Star size={size} className="fill-yellow-400 text-yellow-400" />
              </div>
            )}
          </div>
        )
      })}
      {showValue && (
        <span className="text-sm text-gray-600 ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}
