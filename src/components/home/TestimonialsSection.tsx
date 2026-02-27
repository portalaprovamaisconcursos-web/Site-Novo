'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Testimonial } from '@/types'
import { StarRating } from '@/components/ui/StarRating'
import { Quote } from 'lucide-react'
import Image from 'next/image'
import { getInitials } from '@/lib/utils'

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadTestimonials()
  }, [])

  async function loadTestimonials() {
    try {
      const { data } = await supabase
        .from('testimonials')
        .select('*')
        .eq('approved', true)
        .order('created_at', { ascending: false })
        .limit(6)

      if (data) setTestimonials(data)
    } catch (error) {
      console.error('Error loading testimonials:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Depoimentos de Nossos Alunos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (testimonials.length === 0) {
    return null
  }

  return (
    <section className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          💬 Depoimentos de Nossos Alunos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(testimonial => (
            <div
              key={testimonial.id}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <Quote className="text-primary mb-4" size={32} />
              
              <div className="flex items-center gap-4 mb-4">
                {testimonial.photo ? (
                  <Image
                    src={testimonial.photo}
                    alt={testimonial.name}
                    width={56}
                    height={56}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                    {getInitials(testimonial.name)}
                  </div>
                )}
                
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <StarRating rating={testimonial.rating} size={16} />
                </div>
              </div>

              <p className="text-gray-600 italic mb-3">
                "{testimonial.text}"
              </p>

              {testimonial.product_name && (
                <p className="text-sm text-gray-500">
                  Produto: <span className="font-semibold">{testimonial.product_name}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
