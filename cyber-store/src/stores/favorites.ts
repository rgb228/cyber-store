import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '@/types'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<Product[]>([])

  function toggleFavorite(product: Product) {
    const exists = items.value.find((item) => item.id === product.id)
    if (exists) {
      items.value = items.value.filter((item) => item.id !== product.id)
    } else {
      items.value.push(product)
    }
  }

  function isFavorite(id: number): boolean {
    return items.value.some((item) => item.id === id)
  }

  const count = computed(() => items.value.length)

  return { items, toggleFavorite, isFavorite, count }
})