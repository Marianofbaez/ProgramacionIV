import { defineStore } from "pinia";
import { ref } from "vue";
import { addressesService } from "@/api/services/addresses.service";
export const useAddressesStore = defineStore("addresses", () => {
    const addresses = ref([]);
    const loading = ref(false);
    const error = ref(null);
    async function fetchAddresses() {
        loading.value = true;
        error.value = null;
        try {
            const response = await addressesService.getMyAddresses();
            addresses.value = response.data;
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al cargar direcciones";
            console.error("Error fetching addresses:", err);
        }
        finally {
            loading.value = false;
        }
    }
    async function addAddress(addressData) {
        loading.value = true;
        error.value = null;
        try {
            const response = await addressesService.addAddress(addressData);
            await fetchAddresses();
            return response.data;
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al a\u00F1adir direcci\u00F3n";
            console.error("Error adding address:", err);
            throw err;
        }
        finally {
            loading.value = false;
        }
    }
    return {
        addresses,
        loading,
        error,
        fetchAddresses,
        addAddress,
    };
});
