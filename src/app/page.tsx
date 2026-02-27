import { HeroBanner } from '@/components/home/HeroBanner'
import { SearchBar } from '@/components/home/SearchBar'
import { CategoryGrid } from '@/components/home/CategoryGrid'
import { ProductSection } from '@/components/home/ProductSection'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'

export default function Home() {
  return (
    <div>
      <HeroBanner />
      <SearchBar />
      <CategoryGrid />
      <ProductSection title="✨ Lançamentos" filter="launch" icon="✨" />
      <ProductSection title="🔥 Mais Vendidas" filter="bestseller" icon="🔥" />
      <ProductSection title="⭐ Destaques" filter="featured" icon="⭐" />
      <ProductSection title="⏰ Pré-venda" filter="presale" icon="⏰" />
      <TestimonialsSection />
    </div>
  )
}
