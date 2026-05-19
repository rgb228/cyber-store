import ky from 'ky'
import type { Product } from '@/types'

const API_URL = 'http://localhost:1452/api'

export const api = {
  async getProducts(): Promise<Product[]> {
    const data: any[] = await ky.get(`${API_URL}/products/`).json()
    return data.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.discount_price || item.price,
      images: item.images,
      brand: item.brand,
      category: item.category,
      color: item.color,
      rating: item.rating,
      characteristics: item.characteristics,
      discount_price: item.discount_price,
      guarantee: item.guarantee,
      count_review: item.count_review,
    }))
  },

  async getProductById(id: number): Promise<Product> {
    const item: any = await ky.get(`${API_URL}/products/${id}`).json()
    return {
      id: item.id,
      name: item.name,
      price: item.discount_price || item.price,
      images: item.images,
      brand: item.brand,
      category: item.category,
      color: item.color,
      rating: item.rating,
      characteristics: item.characteristics,
      discount_price: item.discount_price,
      guarantee: item.guarantee,
      count_review: item.count_review,
    }
  },

  getImageUrl(filename: string): string {
    return `http://localhost:1452/${filename}`
  }
}