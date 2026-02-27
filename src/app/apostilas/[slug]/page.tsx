import { notFound } from 'next/navigation'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { Product } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { StarRating } from '@/components/ui/StarRating'
import { formatPrice, getInitials } from '@/lib/utils'
import { MapPin, FileText, Download, Zap, ExternalLink, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/Button'

async function getProduct(slug: string): Promise<Product | null> {
  const { data } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('slug', slug)
    .eq('active', true)
    .single()

  return data
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug)
  
  if (!product) {
    return {
      title: 'Produto não encontrado',
    }
  }

  return {
    title: `${product.title} - +QApostilas`,
    description: product.description?.substring(0, 160) || `Apostila de ${product.title}`,
  }
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug)

  if (!product) {
    notFound()
  }

  const hasDiscount = product.original_price && product.original_price > (product.price || 0)
  const showHotmart = product.button_type === 'hotmart' || product.button_type === 'both'
  const showPartner = product.button_type === 'partner' || product.button_type === 'both'

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Image */}
          <div className="space-y-4">
            <div className="relative h-[500px] bg-gray-100 rounded-xl overflow-hidden">
              {product.cover_image ? (
                <Image
                  src={product.cover_image}
                  alt={product.title}
                  fill
                  className="object-contain p-4"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700 text-white">
                  <div className="text-center">
                    <div className="text-8xl font-bold mb-4">
                      {getInitials(product.title)}
                    </div>
                    <div className="text-2xl opacity-80">Apostila Digital</div>
                  </div>
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.is_launch && <Badge variant="new">✨ NOVO</Badge>}
                {product.is_bestseller && <Badge variant="bestseller">🔥 MAIS VENDIDA</Badge>}
                {product.is_featured && <Badge variant="featured">⭐ DESTAQUE</Badge>}
                {product.is_presale && <Badge variant="presale">⏰ PRÉ-VENDA</Badge>}
              </div>
            </div>

            {/* Digital Badge */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800 font-semibold text-center">
                ✅ 100% Digital - Envio automático após a compra
              </p>
            </div>
          </div>

          {/* Right Column - Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.title}
              </h1>

              {/* Organ and Position */}
              <div className="space-y-2 mb-4">
                {product.organ && (
                  <p className="text-lg">
                    <span className="font-semibold text-gray-700">Órgão:</span>{' '}
                    <span className="text-gray-900">{product.organ}</span>
                  </p>
                )}
                {product.position && (
                  <p className="text-lg">
                    <span className="font-semibold text-gray-700">Cargo:</span>{' '}
                    <span className="text-gray-900">{product.position}</span>
                  </p>
                )}
                {(product.state || product.city) && (
                  <div className="flex items-center gap-2 text-lg">
                    <MapPin size={20} className="text-gray-600" />
                    <span className="text-gray-900">
                      {product.city && product.state 
                        ? `${product.city} - ${product.state}`
                        : product.state || product.city}
                    </span>
                  </div>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <StarRating rating={product.rating} size={20} showValue />
                {product.rating_count > 0 && (
                  <span className="text-gray-600">
                    ({product.rating_count} avaliações)
                  </span>
                )}
              </div>

              {/* Edital Updated */}
              {product.edital_updated && (
                <div className="bg-green-100 border border-green-300 rounded-lg p-3 mb-4">
                  <p className="text-green-800 font-semibold flex items-center gap-2">
                    ✅ Atualizado conforme o último edital
                  </p>
                </div>
              )}

              {/* Price */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                {hasDiscount && (
                  <p className="text-xl text-gray-400 line-through mb-1">
                    {formatPrice(product.original_price)}
                  </p>
                )}
                <p className="text-4xl font-bold text-primary mb-4">
                  {formatPrice(product.price)}
                </p>

                {/* Action Buttons */}
                <div className="space-y-3">
                  {showHotmart && product.hotmart_url && (
                    <a
                      href={product.hotmart_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Button 
                        className="w-full bg-accent hover:bg-orange-600 text-lg py-4"
                        size="lg"
                      >
                        <ShoppingCart className="mr-2" size={24} />
                        COMPRAR AGORA
                      </Button>
                    </a>
                  )}

                  {showPartner && product.partner_url && (
                    <a
                      href={product.partner_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Button 
                        variant="outline"
                        className="w-full text-lg py-4"
                        size="lg"
                      >
                        <ExternalLink className="mr-2" size={20} />
                        COMPRAR NO SITE OFICIAL
                      </Button>
                    </a>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {product.pages_count && (
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <FileText className="mx-auto mb-2 text-primary" size={24} />
                    <p className="font-semibold text-gray-800">{product.pages_count}</p>
                    <p className="text-sm text-gray-600">Páginas</p>
                  </div>
                )}
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <Download className="mx-auto mb-2 text-primary" size={24} />
                  <p className="font-semibold text-gray-800">Digital</p>
                  <p className="text-sm text-gray-600">Formato PDF</p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <Zap className="mx-auto mb-2 text-primary" size={24} />
                  <p className="font-semibold text-gray-800">Automático</p>
                  <p className="text-sm text-gray-600">Envio imediato</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description and Content */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Description */}
          {product.description && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Descrição</h2>
              <div className="prose max-w-none text-gray-700 whitespace-pre-line">
                {product.description}
              </div>
            </div>
          )}

          {/* Programmatic Content */}
          {product.programmatic_content && product.programmatic_content.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Conteúdo Programático</h2>
              <div className="space-y-4">
                {product.programmatic_content.map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-bold text-lg text-primary mb-2">
                      {item.subject}
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {item.topics.map((topic, topicIndex) => (
                        <li key={topicIndex}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
