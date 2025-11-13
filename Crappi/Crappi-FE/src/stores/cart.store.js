import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { cartService } from "@/api/services/cart.service";
export const useCartStore = defineStore("cart", () => {
    const cart = ref(null);
    const loading = ref(false);
    const error = ref(null);
    const items = computed(() => cart.value?.items || []);
    const subtotal = computed(() => cart.value?.subtotal || 0);
    const deliveryFee = computed(() => cart.value?.deliveryFee || 0);
    const taxes = computed(() => cart.value?.taxes || 0);
    const total = computed(() => cart.value?.total || 0);
    async function fetchCart() {
        loading.value = true;
        error.value = null;
        try {
            const response = await cartService.getCart();
            cart.value = response.data;
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al cargar el carrito";
            console.error("Error fetching cart:", err);
        }
        finally {
            loading.value = false;
        }
    }
    async function addItem(menuItemId, quantity) {
        loading.value = true;
        error.value = null;
        try {
            await cartService.addItem({ menuItemId, quantity });
            await fetchCart();
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al a\u00F1adir item";
            console.error("Error adding item:", err);
            throw err;
        }
        finally {
            loading.value = false;
        }
    }
    async function updateQuantity(itemId, quantity) {
        loading.value = true;
        error.value = null;
        try {
            await cartService.updateItemQuantity(itemId, quantity);
            await fetchCart();
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al actualizar cantidad";
            console.error("Error updating quantity:", err);
            throw err;
        }
        finally {
            loading.value = false;
        }
    }
    async function deleteItem(itemId) {
        loading.value = true;
        error.value = null;
        try {
            await cartService.deleteItem(itemId);
            await fetchCart();
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al eliminar item";
            console.error("Error deleting item:", err);
            throw err;
        }
        finally {
            loading.value = false;
        }
    }
    function clearCart() {
        cart.value = null;
    }
    return {
        cart,
        items,
        subtotal,
        deliveryFee,
        taxes,
        total,
        loading,
        error,
        fetchCart,
        addItem,
        updateQuantity,
        deleteItem,
        clearCart,
    };
});
