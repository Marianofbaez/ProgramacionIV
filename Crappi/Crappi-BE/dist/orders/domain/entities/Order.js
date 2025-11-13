"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderItem = exports.Order = void 0;
class Order {
    constructor(id, userId, restaurantId, addressSnapshot, status = "PLACED", total = 0, driverId, createdAt) {
        this.id = id;
        this.userId = userId;
        this.restaurantId = restaurantId;
        this.addressSnapshot = addressSnapshot;
        this.status = status;
        this.total = total;
        this.driverId = driverId;
        this.createdAt = createdAt;
    }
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
    assignDriver(driverId) {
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
exports.Order = Order;
class OrderItem {
    constructor(id, orderId, menuItemId, nameSnapshot, unitPriceSnapshot, quantity) {
        this.id = id;
        this.orderId = orderId;
        this.menuItemId = menuItemId;
        this.nameSnapshot = nameSnapshot;
        this.unitPriceSnapshot = unitPriceSnapshot;
        this.quantity = quantity;
    }
    getSubtotal() {
        return this.unitPriceSnapshot * this.quantity;
    }
}
exports.OrderItem = OrderItem;
//# sourceMappingURL=Order.js.map