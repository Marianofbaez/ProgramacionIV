export class Cart {
    constructor(public readonly id: string, public userId: string, public items: CartItem[] = []) { }
}
export class CartItem {
    constructor(public readonly id: string, public cartId: string, public menuItemId: string, public quantity: number, public unitPriceSnapshot: number) { }
}
