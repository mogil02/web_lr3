import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  // Создаем роутер с историей и указываем базовый путь приложения
  history: createWebHistory(import.meta.env.BASE_URL),
  // НАстройка маршрутов
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/product/:id',
      name: 'product',
      // Отложенная загрузка
      component: () => import('../views/ProductDetail.vue')
    }
  ]
})

export default router
1