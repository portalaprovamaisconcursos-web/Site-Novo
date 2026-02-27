export interface SiteSetting {
  id: string
  key: string
  value: string
  created_at: string
  updated_at: string
}

export interface Banner {
  id: string
  image_url: string
  title: string | null
  subtitle: string | null
  link_url: string | null
  order_index: number
  active: boolean
  created_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string | null
  color: string | null
  order_index: number
  active: boolean
  created_at: string
}

export interface Product {
  id: string
  title: string
  slug: string
  category_id: string | null
  organ: string | null
  position: string | null
  state: string | null
  city: string | null
  description: string | null
  cover_image: string | null
  pages_count: number | null
  price: number | null
  original_price: number | null
  hotmart_url: string | null
  partner_url: string | null
  button_type: 'hotmart' | 'partner' | 'both'
  is_featured: boolean
  is_launch: boolean
  is_bestseller: boolean
  is_presale: boolean
  edital_updated: boolean
  programmatic_content: ProgrammaticContent[] | null
  rating: number
  rating_count: number
  active: boolean
  created_at: string
  updated_at: string
  category?: Category
}

export interface ProgrammaticContent {
  subject: string
  topics: string[]
}

export interface Testimonial {
  id: string
  name: string
  photo: string | null
  text: string
  rating: number
  product_name: string | null
  approved: boolean
  created_at: string
}

export interface ProductWithCategory extends Product {
  categories: Category
}
