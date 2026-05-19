<template>
  <img :src="'http://localhost:1452/' + product?.images[0]" />
  <h1>{{ product?.name }}</h1>
  <p>${{ product?.price }}</p>
  <p>Рейтинг: {{ product?.rating }}</p>
  <p>Цвет: {{ product?.color }}</p>

  <h3>Характеристики</h3>
  <ul>
    <li v-for="char in product?.characteristics" :key="char.characteristic">
      {{ char.characteristic }}: {{ char.value }} {{ char.unit_type }}
    </li>
  </ul>

  <button @click="addToCart">Добавить в корзину</button>
  <button v-if="product" @click="fav.toggleFavorite(product)">
    {{ fav.isFavorite(product.id) ? 'Убрать из избранного' : 'В избранное' }}
  </button>
</template>

<script setup lang="ts">
import { api } from '@/api'
import type { Product } from '@/types'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'

const fav = useFavoritesStore()
const product = ref<Product>()
const route = useRoute()
const cart = useCartStore()

onMounted(async () => {
  product.value = await api.getProductById(Number(route.params.id))
})

function addToCart() {
  if (product.value) {
    cart.addToCart({
      id: product.value.id,
      name: product.value.name,
      price: product.value.price,
      images: product.value.images,
    })
  }
}
</script>