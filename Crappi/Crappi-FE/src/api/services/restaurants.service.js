import apiClient from "../client";
export const restaurantsService = {
    getRestaurants(search) {
        const params = search ? { search } : {};
        return apiClient.get("/restaurants", { params });
    },
    getMenuByRestaurant(restaurantId) {
        return apiClient.get(`/restaurants/${restaurantId}/menu`);
    },
    getMyRestaurant() {
        return apiClient.get("/vendor/restaurant");
    },
    getMyMenu() {
        return apiClient.get("/vendor/menu-items");
    },
    addMenuItem(data) {
        return apiClient.post("/vendor/menu-items", data);
    },
    updateMenuItem(itemId, data) {
        return apiClient.patch(`/vendor/menu-items/${itemId}`, data);
    },
    deleteMenuItem(itemId) {
        return apiClient.patch(`/vendor/menu-items/${itemId}`, { isAvailable: false });
    },
    getMyRestaurantOrders() {
        return apiClient.get("/vendor/orders");
    },
    updateMyRestaurant(data) {
        return apiClient.patch("/vendor/restaurant", data);
    },
};
