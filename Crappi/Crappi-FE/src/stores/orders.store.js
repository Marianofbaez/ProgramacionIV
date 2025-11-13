import { defineStore } from "pinia";
import { ref } from "vue";
import { ordersService } from "@/api/services/orders.service";
export const useOrdersStore = defineStore("orders", () => {
    const orders = ref([]);
    const currentOrder = ref(null);
    const loading = ref(false);
    const error = ref(null);
    async function fetchOrders() {
        loading.value = true;
        error.value = null;
        try {
            const response = await ordersService.getMyOrders();
            orders.value = response.data;
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al cargar \u00F3rdenes";
            console.error("Error fetching orders:", err);
        }
        finally {
            loading.value = false;
        }
    }
    async function fetchOrderById(orderId) {
        loading.value = true;
        error.value = null;
        try {
            const response = await ordersService.getOrderById(orderId);
            currentOrder.value = response.data;
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al cargar la orden";
            console.error("Error fetching order:", err);
        }
        finally {
            loading.value = false;
        }
    }
    async function checkout(restaurantId, addressId) {
        loading.value = true;
        error.value = null;
        try {
            const response = await ordersService.checkout({ restaurantId, addressId });
            currentOrder.value = response.data;
            return response.data;
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error en el checkout";
            console.error("Error during checkout:", err);
            throw err;
        }
        finally {
            loading.value = false;
        }
    }
    function setCurrentOrder(order) {
        currentOrder.value = order;
    }
    return {
        orders,
        currentOrder,
        loading,
        error,
        fetchOrders,
        fetchOrderById,
        checkout,
        setCurrentOrder,
    };
});
