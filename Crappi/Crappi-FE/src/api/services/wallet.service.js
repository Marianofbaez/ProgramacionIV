import apiClient from "../client";
export const walletService = {
    getBalance() {
        return apiClient.get("/wallet/balance");
    },
    holdFunds(data) {
        return apiClient.post("/wallet/hold", data);
    },
    captureFunds(data) {
        return apiClient.post("/wallet/capture", data);
    },
    releaseFunds(data) {
        return apiClient.post("/wallet/release", data);
    },
};
