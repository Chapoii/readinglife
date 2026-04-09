<template>
  <Teleport to="body">
    <div class="modal-backdrop" @click="$emit('close')">
      <div class="modal-content" @click.stop>
        <button class="close-btn" @click="$emit('close')">×</button>

        <div class="modal-body">
          <div class="modal-cover">
            <img :src="book.cover" :alt="book.title" />
            <div class="modal-rating">
              <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= book.rating }">★</span>
            </div>
          </div>

          <div class="modal-info">
            <div class="modal-category">{{ book.category }}</div>
            <h2 class="modal-title">{{ book.title }}</h2>
            <p class="modal-author">{{ book.author }}</p>

            <div class="modal-meta">
              <div class="meta-item">
                <span class="meta-icon">📅</span>
                <span>{{ formatDate(book.readDate) }}</span>
              </div>
              <div class="meta-item">
                <span class="meta-icon">🏷️</span>
                <span>{{ book.tags.join(', ') }}</span>
              </div>
            </div>

            <div class="modal-description">
              <h3>简介</h3>
              <p>{{ book.description }}</p>
            </div>

            <div class="modal-actions">
              <button class="action-btn primary" @click="$emit('close')">关闭</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  book: { type: Object, required: true }
})

defineEmits(['close'])

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-content {
  background: var(--bg-card);
  border-radius: 24px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.3s ease;
  position: relative;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.05);
  font-size: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
  z-index: 10;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.1);
  transform: rotate(90deg);
}

.modal-body {
  display: flex;
  gap: 0;
  overflow-y: auto;
  max-height: calc(90vh - 20px);
}

.modal-cover {
  width: 40%;
  min-width: 280px;
  position: relative;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.modal-cover img {
  width: 100%;
  max-width: 220px;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
}

.modal-rating {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 2px;
  background: rgba(255, 255, 255, 0.95);
  padding: 6px 14px;
  border-radius: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.star {
  color: var(--text-lighter);
  font-size: 1.1rem;
}

.star.filled {
  color: #f1c40f;
}

.modal-info {
  flex: 1;
  padding: 40px;
}

.modal-category {
  display: inline-block;
  background: rgba(230, 126, 34, 0.1);
  color: var(--accent);
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 16px;
}

.modal-title {
  font-family: 'Noto Serif SC', serif;
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 8px;
  line-height: 1.3;
}

.modal-author {
  color: var(--text-light);
  font-size: 1rem;
  margin-bottom: 24px;
}

.modal-meta {
  display: flex;
  gap: 24px;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--text-lighter);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-light);
  font-size: 0.9rem;
}

.meta-icon {
  font-size: 1.1rem;
}

.modal-description h3 {
  font-family: 'Noto Serif SC', serif;
  font-size: 1.1rem;
  color: var(--primary);
  margin-bottom: 10px;
}

.modal-description p {
  color: var(--text-light);
  line-height: 1.7;
  font-size: 0.95rem;
}

.modal-actions {
  margin-top: 32px;
}

.action-btn {
  padding: 12px 32px;
  border-radius: 25px;
  border: none;
  font-size: 0.95rem;
  font-family: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.action-btn.primary {
  background: var(--accent);
  color: #fff;
}

.action-btn.primary:hover {
  background: var(--accent-light);
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(230, 126, 34, 0.4);
}

@media (max-width: 768px) {
  .modal-body {
    flex-direction: column;
  }

  .modal-cover {
    width: 100%;
    min-width: unset;
    padding: 30px 20px;
  }

  .modal-cover img {
    max-width: 160px;
  }

  .modal-info {
    padding: 24px;
  }

  .modal-title {
    font-size: 1.4rem;
  }

  .modal-meta {
    flex-direction: column;
    gap: 12px;
  }
}
</style>
