import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '@/types'

interface CartItem extends Product {
  quantity: number
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  function addToCart(product: Pick<Product, 'id' | 'name' | 'price' | 'images'>) {
    const existing = items.value.find((item) => item.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ ...product, brand: '', category: '', color: '', rating: 0, quantity: 1 })
    }
  }

  function removeFromCart(id: number) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  function decreaseQuantity(id: number) {
    const item = items.value.find((item) => item.id === id)
    if (item && item.quantity > 1) {
      item.quantity--
    } else {
      removeFromCart(id)
    }
  }

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  return { items, addToCart, removeFromCart, decreaseQuantity, totalPrice, totalItems }
})