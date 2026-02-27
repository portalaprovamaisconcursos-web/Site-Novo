'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { Banner as BannerType } from '@/types'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function HeroBanner() {
  const [banners, setBanners] = useState<BannerType[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadBanners()
  }, [])

  useEffect(() => {
    if (banners.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % banners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [banners.length])

  async function loadBanners() {
    try {
      const { data } = await supabase
        .from('banners')
        .select('*')
        .eq('active', true)
        .order('order_index')

      if (data && data.length > 0) {
        setBanners(data)
      }
    } catch (error) {
      console.error('Error loading banners:', error)
    } finally {
      setIsLoading(false)
    }
  }

  function nextBanner() {
    setCurrentIndex(prev => (prev + 1) % banners.length)
  }

  function prevBanner() {
    setCurrentIndex(prev => (prev - 1 + banners.length) % banners.length)
  }

  if (isLoading) {
    return (
      <div className="w-full h-[300px] md:h-[500px] bg-gray-200 animate-pulse" />
    )
  }

  if (banners.length === 0) {
    return (
      <div className="w-full h-[300px] md:h-[500px] bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Sua aprovação começa aqui!
          </h1>
          <p className="text-xl md:text-2xl">
            Apostilas atualizadas com o último edital para você passar no concurso
          </p>
        </div>
      </div>
    )
  }

  const currentBanner = banners[currentIndex]

  return (
    <div className="relative w-full h-[300px] md:h-[500px] overflow-hidden">
      <Image
        src={currentBanner.image_url}
        alt={currentBanner.title || 'Banner'}
        fill
        className="object-cover"
        priority
      />

      {currentBanner.title && (
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h2 className="text-3xl md:text-5xl font-bold mb-2">
              {currentBanner.title}
            </h2>
            {currentBanner.subtitle && (
              <p className="text-lg md:text-xl">
                {currentBanner.subtitle}
              </p>
            )}
          </div>
        </div>
      )}

      {banners.length > 1 && (
        <>
          <button
            onClick={prevBanner}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full transition"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextBanner}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full transition"
          >
            <ChevronRight size={24} />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition ${
                  index === currentIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
