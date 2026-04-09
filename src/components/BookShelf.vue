<template>
  <div class="bookshelf">
    <div class="shelf-stats">
      <span class="stat">共 <strong>{{ books.length }}</strong> 本书</span>
    </div>
    <div class="books-grid">
      <div
        v-for="book in books"
        :key="book.id"
        class="book-card"
        @click="$emit('select', book)"
      >
        <div class="book-cover">
          <img :src="book.cover" :alt="book.title" loading="lazy" />
          <div class="cover-overlay">
            <span class="view-hint">点击查看详情 →</span>
          </div>
          <div class="book-rating">
            <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= book.rating }">★</span>
          </div>
        </div>
        <div class="book-info">
          <h3 class="book-title">{{ book.title }}</h3>
          <p class="book-author">{{ book.author }}</p>
          <div class="book-meta">
            <span class="book-category">{{ book.category }}</span>
            <span class="book-date">{{ formatDate(book.readDate) }}</span>
          </div>
        </div>
      </div>
    </div>
    <div v-if="books.length === 0" class="empty-state">
      <span class="empty-icon">📭</span>
      <p>该分类下暂无书籍</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  books: { type: Array, required: true }
})

defineEmits(['select'])

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}`
}
</script>

<style scoped>
.bookshelf {
  padding-bottom: 40px;
}

.shelf-stats {
  margin-bottom: 20px;
  color: var(--text-light);
  font-size: 0.9rem;
}

.shelf-stats strong {
  color: var(--accent);
  font-size: 1.1rem;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
}

.book-card {
  background: var(--bg-card);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: var(--transition);
}

.book-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-hover);
}

.book-cover {
  position: relative;
  width: 100%;
  padding-top: 133%;
  overflow: hidden;
}

.book-cover img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.book-card:hover .book-cover img {
  transform: scale(1.08);
}

.cover-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%);
  opacity: 0;
  transition: var(--transition);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 16px;
}

.book-card:hover .cover-overlay {
  opacity: 1;
}

.view-hint {
  color: #fff;
  font-size: 0.85rem;
  background: rgba(255, 255, 255, 0.2);
  padding: 4px 14px;
  border-radius: 20px;
  backdrop-filter: blur(4px);
}

.book-rating {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  padding: 3px 8px;
  border-radius: 12px;
  display: flex;
  gap: 1px;
}

.star {
  color: rgba(255, 255, 255, 0.4);
  font-size: 0.75rem;
}

.star.filled {
  color: #f1c40f;
}

.book-info {
  padding: 16px;
}

.book-title {
  font-family: 'Noto Serif SC', serif;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 4px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.book-author {
  color: var(--text-light);
  font-size: 0.82rem;
  margin-bottom: 10px;
}

.book-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.book-category {
  font-size: 0.75rem;
  color: var(--accent);
  background: rgba(230, 126, 34, 0.1);
  padding: 2px 10px;
  border-radius: 10px;
}

.book-date {
  font-size: 0.78rem;
  color: var(--text-lighter);
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-light);
}

.empty-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 12px;
}

@media (max-width: 768px) {
  .books-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 16px;
  }

  .book-info {
    padding: 12px;
  }

  .book-title {
    font-size: 0.9rem;
  }
}
</style>
