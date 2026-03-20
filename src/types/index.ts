export type StoreType = 'farm' | 'market' | 'supermarket' | 'roadside'
export type UserRole = 'user' | 'producer' | 'admin'
export type Season = 'spring' | 'summer' | 'autumn' | 'winter' | 'year_round'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type RecipeCategory = 'breakfast' | 'salad' | 'dessert' | 'drink' | 'side'
export type ArticleCategory = 'health' | 'nutrition' | 'season' | 'howto'

export interface Store {
  id: string
  name: string
  type: StoreType
  address: string
  prefecture: string
  lat: number
  lng: number
  description: string
  phone?: string
  website?: string
  verified: boolean
  created_at: string
}

export interface Review {
  id: string
  store_id: string
  user_id: string
  rating: number
  body: string
  created_at: string
  users?: { display_name: string }
}

export interface Fruit {
  id: string
  name: string
  emoji: string
  season_start: string
  season_end: string
  pick_guide: string
  nutrition: Record<string, string | number>
}

export interface Recipe {
  id: string
  title: string
  slug: string
  category: RecipeCategory
  cook_time: number
  difficulty: Difficulty
  body_mdx: string
  fruit_tags: string[]
  created_at: string
}

export interface AffiliateProduct {
  id: string
  title: string
  region: string
  platform: string
  url: string
  price: number
  fruit_tag: string
  featured: boolean
}
