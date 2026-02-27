'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { Category, ProgrammaticContent } from '@/types'
import { generateSlug } from '@/lib/utils'
import { Plus, X } from 'lucide-react'

export default function EditarProdutoPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [categories, setCategories] = useState<Category[]>([])
  
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category_id: '',
    organ: '',
    position: '',
    state: '',
    city: '',
    description: '',
    cover_image: '',
    pages_count: '',
    price: '',
    original_price: '',
    hotmart_url: '',
    partner_url: '',
    button_type: 'hotmart' as 'hotmart' | 'partner' | 'both',
    is_featured: false,
    is_launch: false,
    is_bestseller: false,
    is_presale: false,
    edital_updated: true,
    active: true,
  })

  const [programmaticContent, setProgrammaticContent] = useState<ProgrammaticContent[]>([
    { subject: '', topics: [''] }
  ])

  useEffect(() => {
    loadCategories()
    loadProduct()
  }, [])

  async function loadProduct() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('id', params.id)
      .single()

    if (data) {
      setFormData({
        title: data.title || '',
        slug: data.slug || '',
        category_id: data.category_id || '',
        organ: data.organ || '',
        position: data.position || '',
        state: data.state || '',
        city: data.city || '',
        description: data.description || '',
        cover_image: data.cover_image || '',
        pages_count: data.pages_count?.toString() || '',
        price: data.price?.toString() || '',
        original_price: data.original_price?.toString() || '',
        hotmart_url: data.hotmart_url || '',
        partner_url: data.partner_url || '',
        button_type: data.button_type || 'hotmart',
        is_featured: data.is_featured || false,
        is_launch: data.is_launch || false,
        is_bestseller: data.is_bestseller || false,
        is_presale: data.is_presale || false,
        edital_updated: data.edital_updated !== false,
        active: data.active !== false,
      })

      if (data.programmatic_content) {
        setProgrammaticContent(data.programmatic_content)
      }
    }
    setLoading(false)
  }

  useEffect(() => {
    if (formData.title && !formData.slug) {
      setFormData(prev => ({ ...prev, slug: generateSlug(prev.title) }))
    }
  }, [formData.title])

  async function loadCategories() {
    const { data } = await supabase.from('categories').select('*').order('order_index')
    if (data) setCategories(data)
  }

  function addSubject() {
    setProgrammaticContent([...programmaticContent, { subject: '', topics: [''] }])
  }

  function removeSubject(index: number) {
    setProgrammaticContent(programmaticContent.filter((_, i) => i !== index))
  }

  function addTopic(subjectIndex: number) {
    const updated = [...programmaticContent]
    updated[subjectIndex].topics.push('')
    setProgrammaticContent(updated)
  }

  function removeTopic(subjectIndex: number, topicIndex: number) {
    const updated = [...programmaticContent]
    updated[subjectIndex].topics = updated[subjectIndex].topics.filter((_, i) => i !== topicIndex)
    setProgrammaticContent(updated)
  }

  function updateSubject(index: number, value: string) {
    const updated = [...programmaticContent]
    updated[index].subject = value
    setProgrammaticContent(updated)
  }

  function updateTopic(subjectIndex: number, topicIndex: number, value: string) {
    const updated = [...programmaticContent]
    updated[subjectIndex].topics[topicIndex] = value
    setProgrammaticContent(updated)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)

    try {
      const { error } = await supabase.from('products').update({
        ...formData,
        pages_count: formData.pages_count ? parseInt(formData.pages_count) : null,
        price: formData.price ? parseFloat(formData.price) : null,
        original_price: formData.original_price ? parseFloat(formData.original_price) : null,
        programmatic_content: programmaticContent.filter(p => p.subject && p.topics.some(t => t)),
      }).eq('id', params.id)

      if (error) throw error

      router.push('/admin/produtos')
    } catch (error) {
      alert('Erro ao atualizar produto')
      console.error(error)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Carregando...</div>
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Editar Produto</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-bold">Informações Básicas</h2>
          
          <div>
            <label className="block text-sm font-medium mb-1">Título *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Slug *</label>
            <input
              type="text"
              required
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Categoria</label>
              <select
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="">Selecione...</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Órgão</label>
              <input
                type="text"
                value={formData.organ}
                onChange={(e) => setFormData({ ...formData, organ: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Cargo</label>
              <input
                type="text"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Estado</label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="SP"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Cidade</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Descrição</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">URL da Capa</label>
              <input
                type="url"
                value={formData.cover_image}
                onChange={(e) => setFormData({ ...formData, cover_image: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Número de Páginas</label>
              <input
                type="number"
                value={formData.pages_count}
                onChange={(e) => setFormData({ ...formData, pages_count: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Preço (R$)</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Preço Original (R$)</label>
              <input
                type="number"
                step="0.01"
                value={formData.original_price}
                onChange={(e) => setFormData({ ...formData, original_price: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-bold">Links de Compra</h2>

          <div>
            <label className="block text-sm font-medium mb-1">URL Hotmart</label>
            <input
              type="url"
              value={formData.hotmart_url}
              onChange={(e) => setFormData({ ...formData, hotmart_url: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">URL Parceiro</label>
            <input
              type="url"
              value={formData.partner_url}
              onChange={(e) => setFormData({ ...formData, partner_url: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Tipo de Botão</label>
            <select
              value={formData.button_type}
              onChange={(e) => setFormData({ ...formData, button_type: e.target.value as any })}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="hotmart">Apenas Hotmart</option>
              <option value="partner">Apenas Parceiro</option>
              <option value="both">Ambos</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-bold">Destaques</h2>

          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_featured}
                onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
              />
              <span>Destaque</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_launch}
                onChange={(e) => setFormData({ ...formData, is_launch: e.target.checked })}
              />
              <span>Lançamento</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_bestseller}
                onChange={(e) => setFormData({ ...formData, is_bestseller: e.target.checked })}
              />
              <span>Mais Vendida</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_presale}
                onChange={(e) => setFormData({ ...formData, is_presale: e.target.checked })}
              />
              <span>Pré-venda</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.edital_updated}
                onChange={(e) => setFormData({ ...formData, edital_updated: e.target.checked })}
              />
              <span>Edital Atualizado</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.active}
                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
              />
              <span>Ativo</span>
            </label>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Conteúdo Programático</h2>
            <Button type="button" size="sm" onClick={addSubject}>
              <Plus size={16} className="mr-1" />
              Adicionar Matéria
            </Button>
          </div>

          {programmaticContent.map((subject, subjectIndex) => (
            <div key={subjectIndex} className="border rounded-lg p-4 space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Nome da matéria"
                  value={subject.subject}
                  onChange={(e) => updateSubject(subjectIndex, e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-lg"
                />
                <Button
                  type="button"
                  size="sm"
                  variant="danger"
                  onClick={() => removeSubject(subjectIndex)}
                >
                  <X size={16} />
                </Button>
              </div>

              {subject.topics.map((topic, topicIndex) => (
                <div key={topicIndex} className="flex gap-2 ml-4">
                  <input
                    type="text"
                    placeholder="Tópico"
                    value={topic}
                    onChange={(e) => updateTopic(subjectIndex, topicIndex, e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-lg text-sm"
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => removeTopic(subjectIndex, topicIndex)}
                  >
                    <X size={16} />
                  </Button>
                </div>
              ))}

              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="ml-4"
                onClick={() => addTopic(subjectIndex)}
              >
                + Adicionar Tópico
              </Button>
            </div>
          ))}
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={saving}>
            {saving ? 'Salvando...' : 'Atualizar Produto'}
          </Button>
          <Button type="button" variant="ghost" onClick={() => router.back()}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}
