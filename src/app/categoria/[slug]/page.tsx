import { supabase } from '@/lib/supabase'
import { Product, Category } from '@/types'
import { ProductCard } from '@/components/product/ProductCard'
import { notFound } from 'next/navigation'

async function getCategory(slug: string): Promise<Category | null> {
  const { data } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .eq('active', true)
    .single()

  return data
}

async function getProductsByCategory(categoryId: string): Promise<Product[]> {
  const { data } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('category_id', categoryId)
    .eq('active', true)
    .order('created_at', { ascending: false })

  return data || []
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const category = await getCategory(params.slug)
  
  if (!category) {
    return {
      title: 'Categoria não encontrada',
    }
  }

  return {
    title: `${category.name} - +QApostilas`,
    description: `Apostilas para concursos na categoria ${category.name}`,
  }
}

export default async function CategoriaPage({ params }: { params: { slug: string } }) {
  const category = await getCategory(params.slug)

  if (!category) {
    notFound()
  }

  const products = await getProductsByCategory(category.id)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
          <span className="text-5xl">{category.icon}</span>
          {category.name}
        </h1>
        <p className="text-gray-600">
          {products.length} {products.length === 1 ? 'apostila disponível' : 'apostilas disponíveis'}
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-2xl font-semibold text-gray-700 mb-2">
            Nenhuma apostila disponível nesta categoria
          </p>
          <p className="text-gray-500">
            Em breve teremos novos conteúdos!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
