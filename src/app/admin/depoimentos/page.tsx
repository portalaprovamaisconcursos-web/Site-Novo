'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Testimonial } from '@/types'
import { Button } from '@/components/ui/Button'
import { StarRating } from '@/components/ui/StarRating'
import { Plus, Trash2, Check, X } from 'lucide-react'
import Image from 'next/image'

export default function AdminDepoimentosPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    photo: '',
    text: '',
    rating: 5,
    product_name: '',
    approved: true,
  })

  useEffect(() => {
    loadTestimonials()
  }, [])

  async function loadTestimonials() {
    const { data } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false })
    if (data) setTestimonials(data)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const { error } = await supabase.from('testimonials').insert(formData)
    if (!error) {
      loadTestimonials()
      setShowForm(false)
      setFormData({ name: '', photo: '', text: '', rating: 5, product_name: '', approved: true })
    }
  }

  async function deleteTestimonial(id: string) {
    if (!confirm('Excluir depoimento?')) return
    await supabase.from('testimonials').delete().eq('id', id)
    loadTestimonials()
  }

  async function toggleApproval(id: string, approved: boolean) {
    await supabase.from('testimonials').update({ approved: !approved }).eq('id', id)
    loadTestimonials()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Depoimentos</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus size={20} className="mr-2" />
          Novo Depoimento
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 mb-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nome *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">URL da Foto</label>
              <input
                type="url"
                value={formData.photo}
                onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Depoimento *</label>
            <textarea
              required
              value={formData.text}
              onChange={(e) => setFormData({ ...formData, text: e.target.value })}
              rows={4}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Avaliação (1-5)</label>
              <input
                type="number"
                min="1"
                max="5"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Produto</label>
              <input
                type="text"
                value={formData.product_name}
                onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.approved}
              onChange={(e) => setFormData({ ...formData, approved: e.target.checked })}
            />
            <span>Aprovado</span>
          </label>
          <div className="flex gap-2">
            <Button type="submit">Salvar</Button>
            <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Cancelar</Button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map(testimonial => (
          <div key={testimonial.id} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-start gap-3 mb-3">
              {testimonial.photo ? (
                <Image src={testimonial.photo} alt={testimonial.name} width={48} height={48} className="rounded-full" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  {testimonial.name[0]}
                </div>
              )}
              <div className="flex-1">
                <h3 className="font-bold">{testimonial.name}</h3>
                <StarRating rating={testimonial.rating} size={14} />
              </div>
            </div>
            <p className="text-gray-700 text-sm mb-3 italic">"{testimonial.text}"</p>
            {testimonial.product_name && (
              <p className="text-xs text-gray-500 mb-3">Produto: {testimonial.product_name}</p>
            )}
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={testimonial.approved ? 'secondary' : 'primary'}
                onClick={() => toggleApproval(testimonial.id, testimonial.approved)}
              >
                {testimonial.approved ? <Check size={16} /> : <X size={16} />}
                {testimonial.approved ? 'Aprovado' : 'Pendente'}
              </Button>
              <Button size="sm" variant="danger" onClick={() => deleteTestimonial(testimonial.id)}>
                <Trash2 size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {testimonials.length === 0 && (
        <div className="text-center py-12 text-gray-500">Nenhum depoimento cadastrado</div>
      )}
    </div>
  )
}
