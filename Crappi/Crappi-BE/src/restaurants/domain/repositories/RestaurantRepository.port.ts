import { Restaurant } from "../entities/Restaurant";
import { MenuItem } from "../entities/MenuItem";
export const RESTAURANT_REPOSITORY = "RESTAURANT_REPOSITORY";
export interface RestaurantRepository {
    search(query?: string): Promise<Restaurant[]>;
    getMenu(restaurantId: string): Promise<MenuItem[]>;
    createMenuItem(data: Partial<MenuItem> & {
        restaurantId: string;
    }): Promise<MenuItem>;
    updateMenuItem(id: string, patch: Partial<MenuItem>): Promise<MenuItem | null>;
    findByOwnerId(ownerId: string): Promise<Restaurant | null>;
    create(restaurant: Restaurant): Promise<Restaurant>;
    updateRestaurant(id: string, patch: Partial<Restaurant>): Promise<Restaurant | null>;
}
