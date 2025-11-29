export const products = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 99990,
    image: new URL('./images/iphone15pro.jpg', import.meta.url).href,
    category: 'Смартфоны',
    description: 'Флагманский смартфон Apple с титановым корпусом и процессором A17 Pro',
    features: ['Дисплей 6.1"', '48 МП камера', 'Face ID', 'iOS 17'],
    inStock: true,
    rating: 4.8
  },
  {
    id: 2,
    name: 'MacBook Air M2',
    price: 129990,
    image: new URL('./images/MacBookAirM2.jpg', import.meta.url).href,
    category: 'Ноутбуки',
    description: 'Ультратонкий ноутбук с чипом Apple M2 и дисплеем Liquid Retina',
    features: ['Экран 13.6"', 'Чип M2', '18 часов работы', 'macOS'],
    inStock: true,
    rating: 4.9
  },
  {
    id: 3,
    name: 'Sony WH-1000XM5',
    price: 29990,
    image: new URL('./images/SonyWH.jpg', import.meta.url).href,
    category: 'Наушники',
    description: 'Беспроводные наушники с шумоподавлением и премиальным звуком',
    features: ['Шумоподавление', '30 часов работы', 'Сенсорное управление', 'Hi-Res Audio'],
    inStock: true,
    rating: 4.7
  },
  {
    id: 4,
    name: 'iPad Pro M1',
    price: 89990,
    image: new URL('./images/ipadpro.jpg', import.meta.url).href,
    category: 'Планшеты',
    description: 'Мощный планшет для профессиональной работы и творчества',
    features: ['Экран 11"', 'Чип M1', 'Поддержка Apple Pencil', '120 Гц'],
    inStock: false,
    rating: 4.6
  },
  {
    id: 5,
    name: 'Apple Watch Series 9',
    price: 39990,
    image: new URL('./images/applewatch.jpg', import.meta.url).href,
    category: 'Смарт-часы',
    description: 'Умные часы с расширенными функциями здоровья и фитнеса',
    features: ['Экран Always-On', 'ЭКГ', 'Кровь кислород', 'watchOS 10'],
    inStock: true,
    rating: 4.5
  },
  {
    id: 6,
    name: 'Samsung Galaxy S24',
    price: 79990,
    image: new URL('./images/S24.jpg', import.meta.url).href,
    category: 'Смартфоны',
    description: 'Инновационный смартфон с ИИ-функциями и мощным процессором',
    features: ['Дисплей 6.2"', 'ИИ-камера', 'Snapdragon 8 Gen 3', 'Android 14'],
    inStock: true,
    rating: 4.4
  }
]
