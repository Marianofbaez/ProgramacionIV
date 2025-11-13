<template>
  <div class="menu-item-card">
    <div class="content">
      <div class="info">
        <h4>{{ menuItem.name }}</h4>
        <p class="description">{{ menuItem.description }}</p>
        <div class="price">${{ menuItem.price.toFixed(2) }}</div>
      </div>
      <div v-if="menuItem.isAvailable" class="actions">
        <button class="btn-add" @click="handleAddToCart">Añadir</button>
      </div>
      <div v-else class="unavailable">
        <span>No disponible</span>
      </div>
    </div>
  </div>
</template>

<script setup>import { defineProps, defineEmits } from "vue";
const props = defineProps({
    menuItem: {
        type: Object,
        required: true,
    },
});
const emit = defineEmits(["add-to-cart"]);
function handleAddToCart() {
    emit("add-to-cart", props.menuItem);
}
</script>

<style scoped>
.menu-item-card {
  background: white;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.info {
  flex: 1;
}

.info h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.description {
  margin: 0 0 0.5rem 0;
  color: #666;
  font-size: 0.875rem;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ff6b6b;
}

.btn-add {
  padding: 0.5rem 1rem;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-add:hover {
  background-color: #ff5252;
}

.unavailable {
  padding: 0.5rem 1rem;
  background-color: #f5f5f5;
  border-radius: 6px;
  color: #999;
  font-weight: 600;
}
</style>

