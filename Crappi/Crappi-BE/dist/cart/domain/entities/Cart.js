"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartItem = exports.Cart = void 0;
class Cart {
    constructor(id, userId, items = []) {
        this.id = id;
        this.userId = userId;
        this.items = items;
    }
}
exports.Cart = Cart;
class CartItem {
    constructor(id, cartId, menuItemId, quantity, unitPriceSnapshot) {
        this.id = id;
        this.cartId = cartId;
        this.menuItemId = menuItemId;
        this.quantity = quantity;
        this.unitPriceSnapshot = unitPriceSnapshot;
    }
}
exports.CartItem = CartItem;
//# sourceMappingURL=Cart.js.map