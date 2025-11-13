import { defineStore } from "pinia";
import { ref } from "vue";
import { restaurantsService } from "@/api/services/restaurants.service";
export const useRestaurantsStore = defineStore("restaurants", () => {
    const restaurants = ref([]);
    const currentRestaurant = ref(null);
    const menu = ref([]);
    const loading = ref(false);
    const error = ref(null);
    async function fetchRestaurants(search = "") {
        loading.value = true;
        error.value = null;
        try {
            const response = await restaurantsService.getRestaurants(search);
            restaurants.value = response.data;
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al cargar restaurantes";
            console.error("Error fetching restaurants:", err);
        }
        finally {
            loading.value = false;
        }
    }
    async function fetchMenu(restaurantId) {
        loading.value = true;
        error.value = null;
        try {
            const response = await restaurantsService.getMenuByRestaurant(restaurantId);
            menu.value = response.data;
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al cargar el men\u00FA";
            console.error("Error fetching menu:", err);
        }
        finally {
            loading.value = false;
        }
    }
    function setCurrentRestaurant(restaurant) {
        currentRestaurant.value = restaurant;
    }
    return {
        restaurants,
        currentRestaurant,
        menu,
        loading,
        error,
        fetchRestaurants,
        fetchMenu,
        setCurrentRestaurant,
    };
});
