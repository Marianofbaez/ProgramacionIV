import apiClient from "../client";
export const authService = {
    loginWithGoogle(code) {
        return apiClient.post("/auth/google", { code });
    },
};
