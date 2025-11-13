<template>
  <div class="restaurant-detail-page">
    <div class="page-header">
      <h1>{{ restaurantName }}</h1>
      <router-link to="/restaurants" class="btn-back">← Volver</router-link>
    </div>

    <LoadingSpinner v-if="loading" message="Cargando menú..." />
    <ErrorMessage v-if="error" :message="error" />

    <div v-if="!loading && !error && menu.length > 0" class="menu-grid">
      <MenuItemCard
        v-for="item in menu"
        :key="item.id"
        :menu-item="item"
        @add-to-cart="handleAddToCart"
      />
    </div>

    <div v-if="!loading && !error && menu.length === 0" class="empty-state">
      <p>No hay items disponibles en el menú</p>
    </div>
  </div>
</template>

<script setup>import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useRestaurantsStore } from "@/stores/restaurants.store";
import { useCartStore } from "@/stores/cart.store";
import MenuItemCard from "@/components/restaurants/MenuItemCard.vue";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const route = useRoute();
const router = useRouter();
const restaurantsStore = useRestaurantsStore();
const cartStore = useCartStore();
const restaurantId = route.params.id;
const menu = computed(() => restaurantsStore.menu);
const loading = computed(() => restaurantsStore.loading);
const error = computed(() => restaurantsStore.error);
const restaurantName = ref("Restaurante");
onMounted(() => {
    loadMenu();
    loadRestaurantInfo();
});
async function loadMenu() {
    await restaurantsStore.fetchMenu(restaurantId);
}
function loadRestaurantInfo() {
    if (restaurantsStore.currentRestaurant) {
        restaurantName.value = restaurantsStore.currentRestaurant.name;
    }
}
async function handleAddToCart(menuItem) {
    try {
        await cartStore.addItem(menuItem.id, 1);
        alert("\u2705 Item a\u00F1adido al carrito");
    }
    catch (err) {
        alert("\u274C Error al a\u00F1adir item al carrito");
    }
}
</script>

<style scoped>
.restaurant-detail-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  margin: 0;
  color: #2c3e50;
}

.btn-back {
  padding: 0.5rem 1rem;
  background-color: #f0f0f0;
  color: #2c3e50;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-back:hover {
  background-color: #e0e0e0;
}

.menu-grid {
  display: grid;
  gap: 1rem;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #999;
}
</style>



