'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Product } from '@/types'
import { ProductCard } from '@/components/product/ProductCard'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ProductSectionProps {
  title: string
  filter: 'launch' | 'bestseller' | 'featured' | 'presale'
  icon?: string
}

export function ProductSection({ title, filter, icon }: ProductSectionProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [scrollPosition, setScrollPosition] = useState(0)

  useEffect(() => {
    loadProducts()
  }, [filter])

  async function loadProducts() {
    setIsLoading(true)
    try {
      const filterMap = {
        launch: 'is_launch',
        bestseller: 'is_bestseller',
        featured: 'is_featured',
        presale: 'is_presale',
      }

      const { data } = await supabase
        .from('products')
        .select('*, categories(*)')
        .eq('active', true)
        .eq(filterMap[filter], true)
        .order('created_at', { ascending: false })
        .limit(10)

      if (data) setProducts(data)
    } catch (error) {
      console.error('Error loading products:', error)
    } finally {
      setIsLoading(false)
    }
  }

  function scrollLeft() {
    const container = document.getElementById(`products-${filter}`)
    if (container) {
      container.scrollBy({ left: -300, behavior: 'smooth' })
    }
  }

  function scrollRight() {
    const container = document.getElementById(`products-${filter}`)
    if (container) {
      container.scrollBy({ left: 300, behavior: 'smooth' })
    }
  }

  if (isLoading) {
    return (
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-6">
          {icon && <span className="mr-2">{icon}</span>}
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-96 bg-gray-200 rounded-lg animate-pulse" />
          ))}
        </div>
      </section>
    )
  }

  if (products.length === 0) {
    return null
  }

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold">
          {icon && <span className="mr-2">{icon}</span>}
          {title}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={scrollLeft}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={scrollRight}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div
        id={`products-${filter}`}
        className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map(product => (
          <div key={product.id} className="flex-shrink-0 w-[280px]">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  )
}
