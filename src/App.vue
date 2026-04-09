<template>
  <div class="app">
    <header class="header">
      <div class="header-content">
        <div class="logo">
          <span class="logo-icon">📖</span>
          <h1>Reading Life</h1>
          <span class="subtitle">我的阅读书架</span>
        </div>
        <nav class="view-toggle">
          <button
            :class="['toggle-btn', { active: currentView === 'shelf' }]"
            @click="currentView = 'shelf'"
          >
            <span class="btn-icon">📚</span> 书架
          </button>
          <button
            :class="['toggle-btn', { active: currentView === 'timeline' }]"
            @click="currentView = 'timeline'"
          >
            <span class="btn-icon">📅</span> 时间线
          </button>
        </nav>
      </div>
    </header>

    <main class="main">
      <!-- 分类筛选 -->
      <div class="category-bar">
        <button
          v-for="cat in categories"
          :key="cat.id"
          :class="['cat-btn', { active: selectedCategory === cat.id }]"
          @click="selectedCategory = cat.id"
        >
          <span class="cat-icon">{{ cat.icon }}</span>
          {{ cat.name }}
          <span v-if="cat.id !== 'all'" class="cat-count">{{ getCategoryCount(cat.id) }}</span>
        </button>
      </div>

      <!-- 书架视图 -->
      <BookShelf
        v-if="currentView === 'shelf'"
        :books="filteredBooks"
        @select="openDetail"
      />

      <!-- 时间线视图 -->
      <Timeline
        v-else
        :books="filteredBooks"
        @select="openDetail"
      />
    </main>

    <!-- 书籍详情弹窗 -->
    <BookDetail
      v-if="selectedBook"
      :book="selectedBook"
      @close="selectedBook = null"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { books, categories } from './data/books.js'
import BookShelf from './components/BookShelf.vue'
import Timeline from './components/Timeline.vue'
import BookDetail from './components/BookDetail.vue'

const currentView = ref('shelf')
const selectedCategory = ref('all')
const selectedBook = ref(null)

const filteredBooks = computed(() => {
  let result = [...books]
  if (selectedCategory.value !== 'all') {
    result = result.filter(b => b.category === selectedCategory.value)
  }
  return result.sort((a, b) => new Date(b.readDate) - new Date(a.readDate))
})

function getCategoryCount(categoryId) {
  return books.filter(b => b.category === categoryId).length
}

function openDetail(book) {
  selectedBook.value = book
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&family=Noto+Sans+SC:wght@300;400;500;600&display=swap');

:root {
  --primary: #2c3e50;
  --primary-light: #34495e;
  --accent: #e67e22;
  --accent-light: #f39c12;
  --bg: #f8f6f3;
  --bg-card: #ffffff;
  --text: #2c3e50;
  --text-light: #7f8c8d;
  --text-lighter: #bdc3c7;
  --shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  --shadow-hover: 0 8px 30px rgba(0, 0, 0, 0.15);
  --radius: 16px;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

.app {
  min-height: 100vh;
}

.header {
  background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
  padding: 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.15);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 2rem;
}

.logo h1 {
  font-family: 'Noto Serif SC', serif;
  color: #fff;
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: 1px;
}

.subtitle {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.85rem;
  margin-left: 4px;
  padding-left: 12px;
  border-left: 1px solid rgba(255, 255, 255, 0.3);
}

.view-toggle {
  display: flex;
  gap: 8px;
}

.toggle-btn {
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.8);
  padding: 8px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 0.9rem;
  font-family: inherit;
  transition: var(--transition);
  display: flex;
  align-items: center;
  gap: 6px;
}

.toggle-btn:hover {
  background: rgba(255, 255, 255, 0.25);
}

.toggle-btn.active {
  background: rgba(255, 255, 255, 0.95);
  color: var(--primary);
  font-weight: 500;
}

.btn-icon {
  font-size: 1rem;
}

.main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

.category-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 32px;
  flex-wrap: wrap;
  padding: 16px 20px;
  background: var(--bg-card);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.cat-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: 2px solid transparent;
  border-radius: 25px;
  background: var(--bg);
  color: var(--text-light);
  cursor: pointer;
  font-size: 0.88rem;
  font-family: inherit;
  transition: var(--transition);
  white-space: nowrap;
}

.cat-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-1px);
}

.cat-btn.active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
  box-shadow: 0 2px 10px rgba(230, 126, 34, 0.3);
}

.cat-icon {
  font-size: 1rem;
}

.cat-count {
  background: rgba(0, 0, 0, 0.1);
  padding: 1px 7px;
  border-radius: 10px;
  font-size: 0.75rem;
}

.cat-btn.active .cat-count {
  background: rgba(255, 255, 255, 0.3);
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }

  .subtitle {
    border-left: none;
    padding-left: 0;
    margin-left: 0;
    display: block;
  }

  .logo {
    flex-direction: column;
    gap: 4px;
  }

  .category-bar {
    justify-content: center;
  }

  .main {
    padding: 16px;
  }
}
</style>
