export interface Characteristic {
  characteristic: string
  unit_type: string
  value: string
}

export interface Product {
  id: number
  name: string
  price: number
  images: string[]
  brand: string
  category: string
  color: string
  rating: number
  characteristics?: Characteristic[]
  discount_price?: number
  guarantee?: number
  count_review?: number
  quantity?: number
}