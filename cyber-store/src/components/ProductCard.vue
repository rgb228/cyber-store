<template>
  <div>
    <img :src="'http://localhost:1452/' + product.images[0]" />
    <h3>{{ product.name }}</h3>
    <p>${{ product.price }}</p>
    <RouterLink :to="`/product/${product.id}`">Подробнее</RouterLink>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/types'

defineProps<{
  product: Product
}>()
</script>