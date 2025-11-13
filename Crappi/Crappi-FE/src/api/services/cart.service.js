import apiClient from "../client";
export const cartService = {
    getCart() {
        return apiClient.get("/cart");
    },
    addItem(data) {
        return apiClient.post("/cart/items", data);
    },
    updateItemQuantity(itemId, quantity) {
        return apiClient.patch(`/cart/items/${itemId}`, { quantity });
    },
    deleteItem(itemId) {
        return apiClient.delete(`/cart/items/${itemId}`);
    },
};
