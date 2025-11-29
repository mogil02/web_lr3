<template>
  <div class="product-detail">
    <div v-if="product" class="product-content">
      <button @click="$router.back()" class="back-btn">← Назад</button>

      <div class="product-layout">
        <div class="product-image-section">
          <img :src="product.image" :alt="product.name" class="detail-image" />
        </div>

        <div class="product-info-section">
          <span class="category-badge">{{ product.category }}</span>
          <h1 class="product-title">{{ product.name }}</h1>

          <div class="rating-section">
            <span class="rating">⭐ {{ product.rating }}/5</span>
            <span
              :class="[
                'stock-status',
                product.inStock ? 'in-stock' : 'out-of-stock'
              ]"
            >
              {{ product.inStock ? '✓ В наличии' : '✗ Нет в наличии' }}
            </span>
          </div>

          <p class="product-description">{{ product.description }}</p>

          <div class="features">
            <h3>Характеристики:</h3>
            <ul>
              <li v-for="feature in product.features" :key="feature">
                {{ feature }}
              </li>
            </ul>
          </div>

          <div class="price-section">
            <div class="price">{{ product.price.toLocaleString() }} ₽</div>
            <button
              :disabled="!product.inStock"
              :class="['buy-btn', { disabled: !product.inStock }]"
            >
              {{ product.inStock ? 'Добавить в корзину' : 'Нет в наличии' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="loading">
      Товар не найден
    </div>
  </div>
</template>

<script>
import { products } from '@/data/products.js'

export default {
  name: 'ProductDetail',
  data() {
    return {
      product: null
    }
  },
  mounted() {
    this.findProduct()
  },
  watch: {
    '$route.params.id': 'findProduct'
  },
  methods: {
    findProduct() {
      const productId = parseInt(this.$route.params.id)
      this.product = products.find((p) => p.id === productId) || null
    }
  }
}
</script>

<style scoped>
.product-detail {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.back-btn {
  background: none;
  border: 1px solid #ddd;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 30px;
  transition: all 0.3s;
}

.back-btn:hover {
  background: #f5f5f5;
}

.product-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}

.detail-image {
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.category-badge {
  background: #e3f2fd;
  color: #2c5aa0;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}

.product-title {
  font-size: 28px;
  margin: 16px 0;
  color: #333;
}

.rating-section {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  align-items: center;
}

.rating {
  font-size: 18px;
  color: #ffa500;
  font-weight: bold;
}

.stock-status {
  padding: 4px 12px;
  border-radius: 6px;
  font-weight: 500;
}

.in-stock {
  background: #e8f5e8;
  color: #2e7d32;
}

.out-of-stock {
  background: #ffebee;
  color: #c62828;
}

.product-description {
  font-size: 16px;
  line-height: 1.6;
  color: #666;
  margin-bottom: 24px;
}

.features {
  margin-bottom: 30px;
}

.features h3 {
  margin-bottom: 12px;
  color: #333;
}

.features ul {
  list-style: none;
  padding: 0;
}

.features li {
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
  position: relative;
  padding-left: 20px;
}

.features li:before {
  content: '✓';
  color: #2c5aa0;
  position: absolute;
  left: 0;
}

.price-section {
  border-top: 1px solid #eee;
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  font-size: 32px;
  font-weight: bold;
  color: #2c5aa0;
}

.buy-btn {
  background: #2c5aa0;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.buy-btn:hover:not(.disabled) {
  background: #1e3d6f;
}

.buy-btn.disabled {
  background: #ccc;
  cursor: not-allowed;
}

.loading {
  text-align: center;
  font-size: 18px;
  color: #666;
  padding: 40px;
}

@media (max-width: 768px) {
  .product-layout {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>