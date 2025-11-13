<template>
  <div class="restaurants-page">
    <div class="page-header">
      <h1>Restaurantes</h1>
      <div class="filters-container">
        <div class="search-bar">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Buscar restaurantes por nombre..."
            @input="handleSearch"
          />
        </div>
        <div class="category-filter">
          <select v-model="selectedCategory" @change="handleCategoryChange" class="category-select">
            <option value="">Todas las categorías</option>
            <option v-for="category in availableCategories" :key="category" :value="category">
              {{ formatCategory(category) }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <LoadingSpinner v-if="loading" message="Cargando restaurantes..." />
    <ErrorMessage v-if="error" :message="error" />

    <div v-if="!loading && !error" class="restaurants-grid">
      <RestaurantCard
        v-for="restaurant in restaurants"
        :key="restaurant.id"
        :restaurant="restaurant"
        @click="handleRestaurantClick(restaurant)"
      />
    </div>

    <div v-if="!loading && !error && restaurants.length === 0" class="empty-state">
      <p>No se encontraron restaurantes</p>
    </div>
  </div>
</template>

<script setup>import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useRestaurantsStore } from "@/stores/restaurants.store";
import RestaurantCard from "@/components/restaurants/RestaurantCard.vue";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const router = useRouter();
const restaurantsStore = useRestaurantsStore();
const searchQuery = ref("");
const selectedCategory = ref("");
const allRestaurants = computed(() => restaurantsStore.restaurants);
const loading = computed(() => restaurantsStore.loading);
const error = computed(() => restaurantsStore.error);
const availableCategories = computed(() => {
    const categories = new Set();
    allRestaurants.value.forEach(restaurant => {
        if (restaurant.categories && Array.isArray(restaurant.categories)) {
            restaurant.categories.forEach(cat => categories.add(cat));
        }
    });
    return Array.from(categories).sort();
});
const restaurants = computed(() => {
    let filtered = allRestaurants.value;
    if (selectedCategory.value) {
        filtered = filtered.filter(restaurant => restaurant.categories &&
            Array.isArray(restaurant.categories) &&
            restaurant.categories.includes(selectedCategory.value));
    }
    return filtered;
});
onMounted(() => {
    restaurantsStore.fetchRestaurants();
});
function handleSearch() {
    selectedCategory.value = "";
    restaurantsStore.fetchRestaurants(searchQuery.value);
}
function handleCategoryChange() {
    if (selectedCategory.value) {
        searchQuery.value = "";
        restaurantsStore.fetchRestaurants();
    }
}
function formatCategory(category) {
    const formatted = category.charAt(0).toUpperCase() + category.slice(1);
    const translations = {
        "Italian": "Italiano",
        "Fast-food": "Comida R\u00E1pida",
        "Mexican": "Mexicano",
        "Chinese": "Chino",
        "Japanese": "Japon\u00E9s",
        "Pizza": "Pizza",
        "Burger": "Hamburguesas",
        "Sushi": "Sushi"
    };
    return translations[formatted] || formatted;
}
function handleRestaurantClick(restaurant) {
    restaurantsStore.setCurrentRestaurant(restaurant);
    router.push(`/restaurants/${restaurant.id}/menu`);
}
</script>

<style scoped>
.restaurants-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.page-header {
  margin-bottom: 2rem;
}

.page-header h1 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.filters-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .filters-container {
    grid-template-columns: 1fr;
  }
}

.search-bar input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.search-bar input:focus {
  outline: none;
  border-color: #4ecdc4;
}

.search-bar input:hover {
  border-color: #4ecdc4;
}

.category-filter {
  width: 100%;
}

.category-select {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  background-color: white;
  cursor: pointer;
  transition: border-color 0.2s;
}

.category-select:focus {
  outline: none;
  border-color: #4ecdc4;
}

.category-select:hover {
  border-color: #4ecdc4;
}

.restaurants-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #999;
}
</style>

