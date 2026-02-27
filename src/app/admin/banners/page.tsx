'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Banner } from '@/types'
import { Button } from '@/components/ui/Button'
import { Plus, Trash2 } from 'lucide-react'
import Image from 'next/image'

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    image_url: '',
    title: '',
    subtitle: '',
    link_url: '',
    order_index: 0,
    active: true,
  })

  useEffect(() => {
    loadBanners()
  }, [])

  async function loadBanners() {
    const { data } = await supabase.from('banners').select('*').order('order_index')
    if (data) setBanners(data)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const { error } = await supabase.from('banners').insert(formData)
    if (!error) {
      loadBanners()
      setShowForm(false)
      setFormData({ image_url: '', title: '', subtitle: '', link_url: '', order_index: 0, active: true })
    }
  }

  async function deleteBanner(id: string) {
    if (!confirm('Excluir banner?')) return
    await supabase.from('banners').delete().eq('id', id)
    loadBanners()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Banners</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus size={20} className="mr-2" />
          Novo Banner
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 mb-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">URL da Imagem *</label>
            <input
              type="url"
              required
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Título</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Subtítulo</label>
              <input
                type="text"
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Link (opcional)</label>
              <input
                type="url"
                value={formData.link_url}
                onChange={(e) => setFormData({ ...formData, link_url: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Ordem</label>
              <input
                type="number"
                value={formData.order_index}
                onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.active}
              onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
            />
            <span>Ativo</span>
          </label>
          <div className="flex gap-2">
            <Button type="submit">Salvar</Button>
            <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Cancelar</Button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners.map(banner => (
          <div key={banner.id} className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="relative h-48">
              <Image src={banner.image_url} alt={banner.title || 'Banner'} fill className="object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-bold">{banner.title || 'Sem título'}</h3>
              <p className="text-sm text-gray-600">{banner.subtitle}</p>
              <div className="flex items-center justify-between mt-4">
                <span className={`text-xs px-2 py-1 rounded ${banner.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {banner.active ? 'Ativo' : 'Inativo'}
                </span>
                <Button size="sm" variant="danger" onClick={() => deleteBanner(banner.id)}>
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {banners.length === 0 && (
        <div className="text-center py-12 text-gray-500">Nenhum banner cadastrado</div>
      )}
    </div>
  )
}
