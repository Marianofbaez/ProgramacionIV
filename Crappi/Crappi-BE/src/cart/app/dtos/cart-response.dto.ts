export class CartItemDto {
    id: string;
    menuItemId: string;
    name: string;
    quantity: number;
    unitPrice: number;
    constructor(id: string, menuItemId: string, name: string, quantity: number, unitPrice: number) {
        this.id = id;
        this.menuItemId = menuItemId;
        this.name = name;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
    }
}
export class CartResponseDto {
    cartId: string;
    items: CartItemDto[];
    subtotal: number;
    deliveryFee: number;
    taxes: number;
    total: number;
    constructor(cartId: string, items: CartItemDto[], subtotal: number, deliveryFee: number, taxes: number, total: number) {
        this.cartId = cartId;
        this.items = items;
        this.subtotal = subtotal;
        this.deliveryFee = deliveryFee;
        this.taxes = taxes;
        this.total = total;
    }
}
