"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartResponseDto = exports.CartItemDto = void 0;
class CartItemDto {
    constructor(id, menuItemId, name, quantity, unitPrice) {
        this.id = id;
        this.menuItemId = menuItemId;
        this.name = name;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
    }
}
exports.CartItemDto = CartItemDto;
class CartResponseDto {
    constructor(cartId, items, subtotal, deliveryFee, taxes, total) {
        this.cartId = cartId;
        this.items = items;
        this.subtotal = subtotal;
        this.deliveryFee = deliveryFee;
        this.taxes = taxes;
        this.total = total;
    }
}
exports.CartResponseDto = CartResponseDto;
//# sourceMappingURL=cart-response.dto.js.map