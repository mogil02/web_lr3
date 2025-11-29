<template>
  <div class="home-page">
    <header class="page-header">
      <h1>📱 TechStore - Каталог электроники</h1>
      <p>Лучшие гаджеты и устройства для работы и развлечений</p>
    </header>

    <div class="filters">
      <select v-model="selectedCategory" class="category-filter">
        <option value="">Все категории</option>
        <option value="Смартфоны">Смартфоны</option>
        <option value="Ноутбуки">Ноутбуки</option>
        <option value="Наушники">Наушники</option>
        <option value="Планшеты">Планшеты</option>
        <option value="Смарт-часы">Смарт-часы</option>
      </select>

      <div class="stock-filter">
        <label>
          <input type="checkbox" v-model="showOnlyInStock" />
          Только в наличии
        </label>
      </div>
    </div>

    <div class="products-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <div v-if="filteredProducts.length === 0" class="no-products">
      Товары не найдены
    </div>
  </div>
</template>

<script>
import { products } from '@/data/products.js'
import ProductCard from '@/components/ProductCard.vue'

export default {
  name: 'HomeView',
  components: {
    ProductCard
  },
  data() {
    return {
      products: products,
      selectedCategory: '',
      showOnlyInStock: false
    }
  },
  computed: {
    filteredProducts() {
      let filtered = this.products

      if (this.selectedCategory) {
        filtered = filtered.filter(
          (product) => product.category === this.selectedCategory
        )
      }

      if (this.showOnlyInStock) {
        filtered = filtered.filter((product) => product.inStock)
      }

      return filtered
    }
  }
}
</script>

<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-header h1 {
  color: #2c5aa0;
  margin-bottom: 8px;
}

.page-header p {
  color: #666;
  font-size: 18px;
}

.filters {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  align-items: center;
}

.category-filter {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
}

.stock-filter label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.no-products {
  text-align: center;
  font-size: 18px;
  color: #666;
  padding: 40px;
}
</style>