import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { StarRating } from '@/components/ui/StarRating'
import { formatPrice, getInitials } from '@/lib/utils'
import { MapPin } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.original_price && product.original_price > (product.price || 0)

  return (
    <Link
      href={`/apostilas/${product.slug}`}
      className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative h-64 bg-gray-100 overflow-hidden">
        {product.cover_image ? (
          <Image
            src={product.cover_image}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700 text-white">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">
                {getInitials(product.title)}
              </div>
              <div className="text-sm opacity-80">Apostila</div>
            </div>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.is_launch && <Badge variant="new">✨ NOVO</Badge>}
          {product.is_bestseller && <Badge variant="bestseller">🔥 MAIS VENDIDA</Badge>}
          {product.is_featured && <Badge variant="featured">⭐ DESTAQUE</Badge>}
          {product.is_presale && <Badge variant="presale">⏰ PRÉ-VENDA</Badge>}
        </div>

        {/* Edital Badge */}
        {product.edital_updated && (
          <div className="absolute top-3 right-3">
            <Badge className="bg-green-600 text-white">✅ Edital Atualizado</Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2 group-hover:text-primary transition">
          {product.title}
        </h3>

        {/* Organ and Position */}
        {product.organ && (
          <p className="text-sm text-gray-600 mb-1">
            <span className="font-semibold">{product.organ}</span>
          </p>
        )}
        {product.position && (
          <p className="text-sm text-gray-600 mb-2">
            Cargo: {product.position}
          </p>
        )}

        {/* Location */}
        {(product.state || product.city) && (
          <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
            <MapPin size={14} />
            <span>
              {product.city && product.state 
                ? `${product.city} - ${product.state}`
                : product.state || product.city}
            </span>
          </div>
        )}

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={product.rating} size={16} />
          {product.rating_count > 0 && (
            <span className="text-sm text-gray-500">
              ({product.rating_count})
            </span>
          )}
        </div>

        {/* Price */}
        <div className="mt-auto">
          {hasDiscount && (
            <p className="text-sm text-gray-400 line-through">
              {formatPrice(product.original_price)}
            </p>
          )}
          <p className="text-2xl font-bold text-primary">
            {formatPrice(product.price)}
          </p>
        </div>
      </div>
    </Link>
  )
}
