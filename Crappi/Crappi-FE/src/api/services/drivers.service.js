import apiClient from "../client";
export const driversService = {
    updateAvailability(isAvailable) {
        return apiClient.patch("/driver/availability", { isAvailable });
    },
    getAvailableOrders(status) {
        const params = status ? { status } : {};
        return apiClient.get("/driver/orders/available", { params });
    },
    getMyAcceptedOrders() {
        return apiClient.get("/driver/orders/my");
    },
    acceptOrder(orderId) {
        return apiClient.post(`/driver/orders/${orderId}/accept`);
    },
    updateOrderStatus(orderId, status) {
        return apiClient.patch(`/driver/orders/${orderId}/status`, { status });
    },
    getEarnings() {
        return apiClient.get("/driver/earnings");
    },
    getDeliveredOrdersHistory() {
        return apiClient.get("/driver/orders/delivered");
    },
};
