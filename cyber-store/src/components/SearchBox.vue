<template>
  <div class="search-box">
    <input v-model="searchStore.search" placeholder="Поиск..." @focus="show = true" />
    <div v-if="show && searchStore.search" class="search-dropdown">
      <div v-for="product in filteredProducts" :key="product.id" @click="openProduct(product.id)">
        <img :src="'http://localhost:1452/' + product.images[0]" width="30" />
        {{ product.name }} — ${{ product.price }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSearchStore } from '@/stores/search'
import { api } from '@/api'
import type { Product } from '@/types'
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const searchStore = useSearchStore()
const router = useRouter()
const products = ref<Product[]>([])
const show = ref(false)

onMounted(async () => {
  products.value = await api.getProducts()
})

const filteredProducts = computed(() =>
  products.value
    .filter((p) => p.name.toLowerCase().includes(searchStore.search.toLowerCase()))
    .slice(0, 5)
)

function openProduct(id: number) {
  show.value = false
  searchStore.search = ''
  router.push(`/product/${id}`)
}
</script>

<style scoped>
.search-box {
  position: relative;
  display: inline-block;
}

.search-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  border: 1px solid gray;
  width: 250px;
}

.search-dropdown div {
  padding: 5px;
  cursor: pointer;
}

.search-dropdown div:hover {
  background: lightgray;
}
</style>