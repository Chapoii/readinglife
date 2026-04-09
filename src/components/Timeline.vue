<template>
  <div class="timeline">
    <div class="shelf-stats">
      <span class="stat">共 <strong>{{ books.length }}</strong> 本书</span>
    </div>
    <div class="timeline-container">
      <div class="timeline-line"></div>
      <div
        v-for="(group, index) in groupedBooks"
        :key="group.year"
        class="timeline-group"
        :style="{ animationDelay: `${index * 0.1}s` }"
      >
        <div class="year-marker">
          <span class="year-dot"></span>
          <span class="year-text">{{ group.year }}</span>
        </div>
        <div class="group-books">
          <div
            v-for="book in group.books"
            :key="book.id"
            class="timeline-card"
            @click="$emit('select', book)"
          >
            <div class="card-left">
              <div class="card-date">
                <span class="date-month">{{ getMonth(book.readDate) }}</span>
                <span class="date-day">{{ getDay(book.readDate) }}</span>
              </div>
              <div class="card-connector">
                <span class="connector-dot"></span>
                <span class="connector-line"></span>
              </div>
            </div>
            <div class="card-content">
              <div class="card-cover">
                <img :src="book.cover" :alt="book.title" loading="lazy" />
              </div>
              <div class="card-info">
                <h3 class="card-title">{{ book.title }}</h3>
                <p class="card-author">{{ book.author }}</p>
                <p class="card-desc">{{ book.description }}</p>
                <div class="card-tags">
                  <span class="tag category-tag">{{ book.category }}</span>
                  <span v-for="tag in book.tags" :key="tag" class="tag">#{{ tag }}</span>
                </div>
                <div class="card-rating">
                  <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= book.rating }">★</span>
                </div>
              </div>
            </div>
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
import { computed } from 'vue'

const props = defineProps({
  books: { type: Array, required: true }
})

defineEmits(['select'])

const groupedBooks = computed(() => {
  const groups = {}
  props.books.forEach(book => {
    const year = new Date(book.readDate).getFullYear()
    if (!groups[year]) groups[year] = { year, books: [] }
    groups[year].books.push(book)
  })
  return Object.values(groups).sort((a, b) => b.year - a.year)
})

function getMonth(dateStr) {
  const months = ['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月']
  return months[new Date(dateStr).getMonth()]
}

function getDay(dateStr) {
  return new Date(dateStr).getDate() + '日'
}
</script>

<style scoped>
.timeline {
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

.timeline-container {
  position: relative;
  padding-left: 40px;
}

.timeline-line {
  position: absolute;
  left: 15px;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(to bottom, var(--accent), var(--primary), var(--accent));
  border-radius: 2px;
}

.year-marker {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  margin-top: 10px;
  position: relative;
}

.year-dot {
  width: 16px;
  height: 16px;
  background: var(--accent);
  border-radius: 50%;
  border: 3px solid var(--bg);
  box-shadow: 0 0 0 3px var(--accent);
  position: absolute;
  left: -33px;
  z-index: 1;
}

.year-text {
  font-family: 'Noto Serif SC', serif;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--primary);
  background: var(--bg);
  padding: 4px 16px;
  border-radius: 20px;
  box-shadow: var(--shadow);
}

.group-books {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 20px;
}

.timeline-card {
  display: flex;
  gap: 0;
  cursor: pointer;
  transition: var(--transition);
}

.timeline-card:hover {
  transform: translateX(4px);
}

.card-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 50px;
}

.card-date {
  text-align: center;
  margin-bottom: 6px;
}

.date-month {
  display: block;
  font-size: 0.75rem;
  color: var(--text-light);
}

.date-day {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent);
}

.card-connector {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.connector-dot {
  width: 10px;
  height: 10px;
  background: var(--primary);
  border-radius: 50%;
  border: 2px solid var(--bg);
  box-shadow: 0 0 0 2px var(--primary);
  flex-shrink: 0;
}

.connector-line {
  width: 2px;
  flex: 1;
  background: var(--text-lighter);
  margin-top: 2px;
}

.card-content {
  display: flex;
  gap: 16px;
  background: var(--bg-card);
  border-radius: var(--radius);
  padding: 16px;
  box-shadow: var(--shadow);
  flex: 1;
  transition: var(--transition);
}

.timeline-card:hover .card-content {
  box-shadow: var(--shadow-hover);
}

.card-cover {
  width: 80px;
  min-width: 80px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.card-cover img {
  width: 100%;
  height: 110px;
  object-fit: cover;
}

.card-info {
  flex: 1;
  min-width: 0;
}

.card-title {
  font-family: 'Noto Serif SC', serif;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 4px;
  color: var(--primary);
}

.card-author {
  color: var(--text-light);
  font-size: 0.85rem;
  margin-bottom: 8px;
}

.card-desc {
  color: var(--text-light);
  font-size: 0.82rem;
  line-height: 1.5;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}

.tag {
  font-size: 0.72rem;
  color: var(--text-light);
  background: var(--bg);
  padding: 2px 8px;
  border-radius: 10px;
}

.category-tag {
  color: #fff;
  background: var(--accent);
}

.card-rating {
  display: flex;
  gap: 1px;
}

.star {
  color: var(--text-lighter);
  font-size: 0.85rem;
}

.star.filled {
  color: #f1c40f;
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
  .timeline-container {
    padding-left: 30px;
  }

  .timeline-line {
    left: 10px;
  }

  .year-dot {
    left: -28px;
    width: 12px;
    height: 12px;
  }

  .card-content {
    flex-direction: column;
    gap: 12px;
  }

  .card-cover {
    width: 100%;
    min-width: unset;
  }

  .card-cover img {
    height: 160px;
    width: 100%;
  }

  .card-left {
    min-width: 40px;
  }
}
</style>
