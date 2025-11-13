import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth.store";
const routes = [
    {
        path: "/",
        name: "home",
        component: () => import("@/views/HomeView.vue"),
    },
    {
        path: "/login",
        name: "login",
        component: () => import("@/views/LoginView.vue"),
        meta: { requiresGuest: true },
    },
    {
        path: "/restaurants",
        name: "restaurants",
        component: () => import("@/views/RestaurantsView.vue"),
    },
    {
        path: "/restaurants/:id/menu",
        name: "restaurant-detail",
        component: () => import("@/views/RestaurantDetailView.vue"),
        props: true,
    },
    {
        path: "/cart",
        name: "cart",
        component: () => import("@/views/CartView.vue"),
        meta: { requiresAuth: true, requiresRole: "BUYER" },
    },
    {
        path: "/checkout",
        name: "checkout",
        component: () => import("@/views/CheckoutView.vue"),
        meta: { requiresAuth: true, requiresRole: "BUYER" },
    },
    {
        path: "/orders",
        name: "orders",
        component: () => import("@/views/OrdersView.vue"),
        meta: { requiresAuth: true, requiresRole: "BUYER" },
    },
    {
        path: "/orders/:id",
        name: "order-detail",
        component: () => import("@/views/OrderDetailView.vue"),
        meta: { requiresAuth: true, requiresRole: "BUYER" },
        props: true,
    },
    {
        path: "/profile",
        name: "profile",
        component: () => import("@/views/ProfileView.vue"),
        meta: { requiresAuth: true },
    },
    {
        path: "/addresses",
        name: "addresses",
        component: () => import("@/views/AddressesView.vue"),
        meta: { requiresAuth: true },
    },
    {
        path: "/driver",
        name: "driver",
        component: () => import("@/views/DriverDashboardView.vue"),
        meta: { requiresAuth: true, requiresRole: "DRIVER" },
    },
    {
        path: "/driver/orders",
        name: "driver-orders",
        component: () => import("@/views/DriverDashboardView.vue"),
        meta: { requiresAuth: true, requiresRole: "DRIVER" },
    },
    {
        path: "/driver/earnings",
        name: "driver-earnings",
        component: () => import("@/views/DriverEarningsView.vue"),
        meta: { requiresAuth: true, requiresRole: "DRIVER" },
    },
    {
        path: "/vendor/menu",
        name: "vendor-menu",
        component: () => import("@/views/VendorMenuView.vue"),
        meta: { requiresAuth: true, requiresRole: "VENDOR" },
    },
    {
        path: "/vendor/orders",
        name: "vendor-orders",
        component: () => import("@/views/VendorOrdersView.vue"),
        meta: { requiresAuth: true, requiresRole: "VENDOR" },
    },
];
const router = createRouter({
    history: createWebHistory(),
    routes,
});
router.beforeEach((to, from, next) => {
    const authStore = useAuthStore();
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next({ name: "login", query: { redirect: to.fullPath } });
        return;
    }
    if (to.meta.requiresGuest && authStore.isAuthenticated) {
        next({ name: "home" });
        return;
    }
    if (to.meta.requiresRole) {
        const userRole = authStore.userRole;
        if (!userRole || userRole !== to.meta.requiresRole) {
            if (userRole === "BUYER") {
                next({ name: "restaurants" });
            }
            else if (userRole === "VENDOR") {
                next({ name: "vendor-menu" });
            }
            else if (userRole === "DRIVER") {
                next({ name: "driver-orders" });
            }
            else {
                next({ name: "home" });
            }
            return;
        }
    }
    next();
});
export default router;
