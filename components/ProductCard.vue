<template>
  <div class="product-card" @click="goToProduct">
    <div class="image-container">
      <img :src="product.image" :alt="product.name" class="product-image" />
      <span v-if="!product.inStock" class="out-of-stock">Нет в наличии</span>
    </div>

    <div class="product-info">
      <span class="category">{{ product.category }}</span>
      <h3 class="product-name">{{ product.name }}</h3>
      <div class="rating">
        ⭐ {{ product.rating }}
      </div>
      <p class="product-description">{{ product.description }}</p>
      <div class="price-section">
        <span class="price">{{ product.price.toLocaleString() }} ₽</span>
        <button class="details-btn" @click.stop="goToProduct">
          Подробнее
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  methods: {
    goToProduct() {
      this.$router.push(`/product/${this.product.id}`)
    }
  }
}
</script>

<style scoped>
.product-card {
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.image-container {
  position: relative;
  margin-bottom: 12px;
}

.product-image {
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
}

.out-of-stock {
  position: absolute;
  top: 8px;
  right: 8px;
  background: #ff4757;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.category {
  color: #666;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.product-name {
  margin: 8px 0;
  font-size: 18px;
  color: #333;
}

.rating {
  color: #ffa500;
  font-weight: bold;
  margin-bottom: 8px;
}

.product-description {
  color: #666;
  font-size: 14px;
  line-height: 1.4;
  flex-grow: 1;
  margin-bottom: 12px;
}

.price-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.price {
  font-size: 20px;
  font-weight: bold;
  color: #2c5aa0;
}

.details-btn {
  background: #2c5aa0;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;
}

.details-btn:hover {
  background: #1e3d6f;
}
</style>