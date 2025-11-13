import { Cart, CartItem } from "../entities/Cart";
export const CART_REPOSITORY = "CART_REPOSITORY";
export interface CartRepository {
    findByUserId(userId: string): Promise<Cart | null>;
    createCart(userId: string): Promise<Cart>;
    addItem(item: CartItem): Promise<CartItem>;
    updateItem(id: string, patch: Partial<CartItem>): Promise<CartItem | null>;
    listItems(cartId: string): Promise<CartItem[]>;
    clearCart(cartId: string): Promise<void>;
}
