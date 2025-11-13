<template>
  <div class="restaurant-card" @click="handleClick">
    <div class="image-container">
      <div class="placeholder-image">🍽️</div>
      <span v-show="restaurant.isOpen" class="badge open">Abierto</span>
      <span v-show="!restaurant.isOpen" class="badge closed">Cerrado</span>
    </div>
    <div class="content">
      <h3>{{ restaurant.name }}</h3>
      <div class="categories">
        <span
          v-for="category in restaurant.categories"
          :key="category"
          class="category-tag"
        >
          {{ category }}
        </span>
      </div>
      <div class="rating">
        ⭐ {{ restaurant.ratingAvg?.toFixed(1) || 'N/A' }}
      </div>
    </div>
  </div>
</template>

<script setup>import { defineProps, defineEmits } from "vue";
defineProps({
    restaurant: {
        type: Object,
        required: true,
    },
});
const emit = defineEmits(["click"]);
function handleClick() {
    emit("click");
}
</script>

<style scoped>
.restaurant-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.restaurant-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.image-container {
  position: relative;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder-image {
  font-size: 4rem;
  opacity: 0.3;
}

.badge {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
}

.badge.open {
  background-color: #95e1d3;
  color: white;
}

.badge.closed {
  background-color: #ccc;
  color: white;
}

.content {
  padding: 1rem;
}

.content h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.25rem;
  color: #2c3e50;
}

.categories {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.category-tag {
  padding: 0.25rem 0.5rem;
  background-color: #f0f0f0;
  border-radius: 12px;
  font-size: 0.875rem;
  color: #666;
}

.rating {
  font-size: 0.875rem;
  color: #666;
  font-weight: 600;
}
</style>



