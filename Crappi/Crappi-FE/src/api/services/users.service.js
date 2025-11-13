import apiClient from "../client";
export const usersService = {
    getUserById(userId) {
        return apiClient.get(`/users/${userId}`);
    },
    updateProfile(data) {
        return apiClient.patch("/users/me", data);
    },
};
