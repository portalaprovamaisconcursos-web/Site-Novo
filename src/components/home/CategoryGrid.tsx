'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Category } from '@/types'

export function CategoryGrid() {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    loadCategories()
  }, [])

  async function loadCategories() {
    const { data } = await supabase
      .from('categories')
      .select('*')
      .eq('active', true)
      .order('order_index')

    if (data) setCategories(data)
  }

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center mb-8">Categorias</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {categories.map(category => (
          <Link
            key={category.id}
            href={`/categoria/${category.slug}`}
            className="group flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
            style={{ borderTop: `4px solid ${category.color || '#2563EB'}` }}
          >
            <div className="text-4xl mb-3">{category.icon}</div>
            <h3 className="text-center font-semibold text-gray-800 group-hover:text-primary transition">
              {category.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  )
}
