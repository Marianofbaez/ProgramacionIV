import apiClient from "../client";
export const addressesService = {
    getMyAddresses() {
        return apiClient.get("/me/addresses");
    },
    addAddress(data) {
        return apiClient.post("/me/addresses", data);
    },
};
