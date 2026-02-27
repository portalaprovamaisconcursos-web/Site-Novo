'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Package, Image as ImageIcon, MessageSquare, TrendingUp } from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    banners: 0,
    testimonials: 0,
    categories: 0,
  })

  useEffect(() => {
    loadStats()
  }, [])

  async function loadStats() {
    const [products, banners, testimonials, categories] = await Promise.all([
      supabase.from('products').select('id', { count: 'exact', head: true }),
      supabase.from('banners').select('id', { count: 'exact', head: true }),
      supabase.from('testimonials').select('id', { count: 'exact', head: true }),
      supabase.from('categories').select('id', { count: 'exact', head: true }),
    ])

    setStats({
      products: products.count || 0,
      banners: banners.count || 0,
      testimonials: testimonials.count || 0,
      categories: categories.count || 0,
    })
  }

  const statCards = [
    {
      title: 'Total de Produtos',
      value: stats.products,
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      title: 'Banners Ativos',
      value: stats.banners,
      icon: ImageIcon,
      color: 'bg-green-500',
    },
    {
      title: 'Depoimentos',
      value: stats.testimonials,
      icon: MessageSquare,
      color: 'bg-purple-500',
    },
    {
      title: 'Categorias',
      value: stats.categories,
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.title}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg text-white`}>
                  <Icon size={24} />
                </div>
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Bem-vindo ao Admin</h2>
          <p className="text-gray-600 mb-4">
            Gerencie todo o conteúdo do site +QApostilas através deste painel administrativo.
          </p>
          <ul className="space-y-2 text-gray-700">
            <li>✅ Cadastre e edite produtos (apostilas)</li>
            <li>✅ Gerencie banners da página inicial</li>
            <li>✅ Aprove e modere depoimentos</li>
            <li>✅ Configure informações do site</li>
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Links Rápidos</h2>
          <div className="space-y-3">
            <a
              href="/admin/produtos/novo"
              className="block bg-primary text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition text-center font-medium"
            >
              + Adicionar Novo Produto
            </a>
            <a
              href="/admin/banners"
              className="block bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 transition text-center font-medium"
            >
              Gerenciar Banners
            </a>
            <a
              href="/admin/configuracoes"
              className="block bg-gray-700 text-white px-4 py-3 rounded-lg hover:bg-gray-800 transition text-center font-medium"
            >
              Configurações do Site
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
