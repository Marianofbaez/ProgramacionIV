export type OrderStatus = "PLACED" | "ACCEPTED" | "PREPARING" | "READY_FOR_PICKUP" | "PICKED_UP" | "ON_THE_WAY" | "DELIVERED";
export class Order {
    constructor(public readonly id: string, public userId: string, public restaurantId: string, public addressSnapshot: unknown, public status: OrderStatus = "PLACED", public total: number = 0, public driverId?: string, public readonly createdAt?: Date) { }
    accept() {
        if (this.status !== "PLACED") {
            throw new Error("Can only accept placed orders");
        }
        this.status = "ACCEPTED";
    }
    startPreparing() {
        if (this.status !== "ACCEPTED") {
            throw new Error("Can only prepare accepted orders");
        }
        this.status = "PREPARING";
    }
    markAsReadyForPickup() {
        if (this.status !== "PREPARING") {
            throw new Error("Can only mark as ready when preparing");
        }
        this.status = "READY_FOR_PICKUP";
    }
    assignDriver(driverId: string) {
        this.driverId = driverId;
    }
    markAsPickedUp() {
        if (this.status !== "READY_FOR_PICKUP" && this.status !== "PLACED") {
            throw new Error("Invalid status for pickup");
        }
        this.status = "PICKED_UP";
    }
    markAsOnTheWay() {
        if (this.status !== "PICKED_UP") {
            throw new Error("Can only mark on the way after picked up");
        }
        this.status = "ON_THE_WAY";
    }
    markAsDelivered() {
        if (this.status !== "ON_THE_WAY" && this.status !== "PICKED_UP") {
            throw new Error("Invalid status for delivery");
        }
        this.status = "DELIVERED";
    }
}
export class OrderItem {
    constructor(public readonly id: string, public orderId: string, public menuItemId: string, public nameSnapshot: string, public unitPriceSnapshot: number, public quantity: number) { }
    getSubtotal(): number {
        return this.unitPriceSnapshot * this.quantity;
    }
}
