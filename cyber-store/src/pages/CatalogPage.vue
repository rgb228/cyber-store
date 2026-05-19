<template>
  <h1>Каталог</h1>

  <select v-model="selectedCategory">
    <option value="">Все категории</option>
    <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
  </select>

  <select v-model="selectedColor">
    <option value="">Все цвета</option>
    <option v-for="col in colors" :key="col" :value="col">{{ col }}</option>
  </select>

  <select v-model="sortBy">
    <option value="">Без сортировки</option>
    <option value="cheap">Сначала дешевле</option>
    <option value="expensive">Сначала дороже</option>
  </select>

  <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" />
</template>

<script setup lang="ts">
import { api } from '@/api'
import type { Product } from '@/types'
import { computed, onMounted, ref } from 'vue'
import ProductCard from '@/components/ProductCard.vue'

const products = ref<Product[]>([])
const selectedCategory = ref('')
const selectedColor = ref('')
const sortBy = ref('')

onMounted(async () => {
  products.value = await api.getProducts()
})

const categories = computed(() => [...new Set(products.value.map((p) => p.category))])
const colors = computed(() => [...new Set(products.value.map((p) => p.color))])

const filteredProducts = computed(() => {
  let result = products.value

  if (selectedCategory.value) {
    result = result.filter((p) => p.category === selectedCategory.value)
  }
  if (selectedColor.value) {
    result = result.filter((p) => p.color === selectedColor.value)
  }

  if (sortBy.value === 'cheap') {
    result = [...result].sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'expensive') {
    result = [...result].sort((a, b) => b.price - a.price)
  }

  return result
})
</script>