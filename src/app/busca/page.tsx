import { supabase } from '@/lib/supabase'
import { Product } from '@/types'
import { ProductCard } from '@/components/product/ProductCard'
import { Search } from 'lucide-react'

async function searchProducts(query: string): Promise<Product[]> {
  const { data } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('active', true)
    .or(`title.ilike.%${query}%,organ.ilike.%${query}%,position.ilike.%${query}%,state.ilike.%${query}%,city.ilike.%${query}%`)
    .order('created_at', { ascending: false })

  return data || []
}

export default async function BuscaPage({
  searchParams,
}: {
  searchParams: { q?: string }
}) {
  const query = searchParams.q || ''
  const products = query ? await searchProducts(query) : []

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Resultados da Busca</h1>
        {query && (
          <p className="text-gray-600">
            Buscando por: <span className="font-semibold">"{query}"</span>
          </p>
        )}
      </div>

      {!query ? (
        <div className="text-center py-16">
          <Search size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            Faça uma busca
          </h2>
          <p className="text-gray-500">
            Use a barra de pesquisa para encontrar apostilas
          </p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16">
          <Search size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            Nenhum resultado encontrado
          </h2>
          <p className="text-gray-500">
            Tente buscar com outros termos
          </p>
        </div>
      ) : (
        <>
          <p className="text-gray-600 mb-6">
            {products.length} {products.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
