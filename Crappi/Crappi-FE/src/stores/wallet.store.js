import { defineStore } from "pinia";
import { ref } from "vue";
import { walletService } from "@/api/services/wallet.service";
export const useWalletStore = defineStore("wallet", () => {
    const balance = ref(null);
    const loading = ref(false);
    const error = ref(null);
    async function fetchBalance() {
        loading.value = true;
        error.value = null;
        try {
            const response = await walletService.getBalance();
            balance.value = response.data;
        }
        catch (err) {
            error.value = err.response?.data?.message || "Error al cargar saldo";
            console.error("Error fetching balance:", err);
        }
        finally {
            loading.value = false;
        }
    }
    return {
        balance,
        loading,
        error,
        fetchBalance,
    };
});
