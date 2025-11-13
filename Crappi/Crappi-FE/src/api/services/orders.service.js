import apiClient from "../client";
export const ordersService = {
    checkout(data) {
        return apiClient.post("/orders/checkout", data);
    },
    getMyOrders() {
        return apiClient.get("/orders/my");
    },
    getOrderById(orderId) {
        return apiClient.get(`/orders/${orderId}`);
    },
    updateOrderStatus(orderId, action) {
        return apiClient.patch(`/orders/${orderId}/status`, { action });
    },
};
