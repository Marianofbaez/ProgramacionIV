import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { authService } from "@/api/services/auth.service";
import { usersService } from "@/api/services/users.service";
function getUserRoleFromToken(token) {
    if (!token)
        return null;
    try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.role;
    }
    catch (error) {
        console.error("Error decoding token:", error);
        return null;
    }
}
function getUserIdFromToken(token) {
    if (!token)
        return null;
    try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.sub || null;
    }
    catch (error) {
        console.error("Error decoding token:", error);
        return null;
    }
}
export const useAuthStore = defineStore("auth", () => {
    const token = ref(localStorage.getItem("token") || localStorage.getItem("access_token") || null);
    const user = ref(null);
    const isAuthenticated = computed(() => !!token.value);
    const userRole = computed(() => getUserRoleFromToken(token.value));
    const userId = computed(() => getUserIdFromToken(token.value));
    async function login(googleCode) {
        try {
            const response = await authService.loginWithGoogle(googleCode);
            token.value = response.data.access_token;
            localStorage.setItem("token", token.value);
            localStorage.setItem("access_token", token.value);
            await fetchUser();
        }
        catch (error) {
            console.error("Login error:", error);
            throw error;
        }
    }
    async function fetchUser() {
        try {
            const id = userId.value;
            const response = await usersService.getUserById(id);
            user.value = response.data;
        }
        catch (error) {
            console.error("Error fetching user:", error);
        }
    }
    function logout() {
        token.value = null;
        user.value = null;
        localStorage.removeItem("token");
        localStorage.removeItem("access_token");
    }
    async function updateProfile(profileData) {
        try {
            const response = await usersService.updateProfile(profileData);
            user.value = response.data;
        }
        catch (error) {
            console.error("Error updating profile:", error);
            throw error;
        }
    }
    return {
        token,
        user,
        isAuthenticated,
        userRole,
        userId,
        login,
        logout,
        fetchUser,
        updateProfile,
    };
});
