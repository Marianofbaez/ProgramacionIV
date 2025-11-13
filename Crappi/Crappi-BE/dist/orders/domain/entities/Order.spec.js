"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Order_1 = require("./Order");
describe("Order Entity", () => {
    describe("accept", () => {
        it("debe cambiar el estado de PLACED a ACCEPTED", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "PLACED", 50);
            order.accept();
            expect(order.status).toBe("ACCEPTED");
        });
        it("debe lanzar error si el estado no es PLACED", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "PREPARING", 50);
            expect(() => order.accept()).toThrow("Can only accept placed orders");
        });
    });
    describe("startPreparing", () => {
        it("debe cambiar el estado de ACCEPTED a PREPARING", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "ACCEPTED", 50);
            order.startPreparing();
            expect(order.status).toBe("PREPARING");
        });
        it("debe lanzar error si el estado no es ACCEPTED", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "PLACED", 50);
            expect(() => order.startPreparing()).toThrow("Can only prepare accepted orders");
        });
    });
    describe("markAsReadyForPickup", () => {
        it("debe cambiar el estado de PREPARING a READY_FOR_PICKUP", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "PREPARING", 50);
            order.markAsReadyForPickup();
            expect(order.status).toBe("READY_FOR_PICKUP");
        });
        it("debe lanzar error si el estado no es PREPARING", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "ACCEPTED", 50);
            expect(() => order.markAsReadyForPickup()).toThrow("Can only mark as ready when preparing");
        });
    });
    describe("assignDriver", () => {
        it("debe asignar el driver ID a la orden", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "READY_FOR_PICKUP", 50);
            const driverId = "driver-456";
            order.assignDriver(driverId);
            expect(order.driverId).toBe(driverId);
        });
    });
    describe("markAsPickedUp", () => {
        it("debe cambiar el estado de READY_FOR_PICKUP a PICKED_UP", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "READY_FOR_PICKUP", 50);
            order.markAsPickedUp();
            expect(order.status).toBe("PICKED_UP");
        });
        it("debe permitir marcar como PICKED_UP desde PLACED", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "PLACED", 50);
            order.markAsPickedUp();
            expect(order.status).toBe("PICKED_UP");
        });
    });
    describe("markAsOnTheWay", () => {
        it("debe cambiar el estado de PICKED_UP a ON_THE_WAY", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "PICKED_UP", 50);
            order.markAsOnTheWay();
            expect(order.status).toBe("ON_THE_WAY");
        });
        it("debe lanzar error si el estado no es PICKED_UP", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "READY_FOR_PICKUP", 50);
            expect(() => order.markAsOnTheWay()).toThrow("Can only mark on the way after picked up");
        });
    });
    describe("markAsDelivered", () => {
        it("debe cambiar el estado de ON_THE_WAY a DELIVERED", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "ON_THE_WAY", 50);
            order.markAsDelivered();
            expect(order.status).toBe("DELIVERED");
        });
        it("debe permitir marcar como DELIVERED desde PICKED_UP", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "PICKED_UP", 50);
            order.markAsDelivered();
            expect(order.status).toBe("DELIVERED");
        });
        it("debe lanzar error si el estado es inv\u00E1lido", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "PREPARING", 50);
            expect(() => order.markAsDelivered()).toThrow("Invalid status for delivery");
        });
    });
    describe("flujo completo de estados", () => {
        it("debe permitir transiciones de estado correctas en orden", () => {
            const order = new Order_1.Order("order-123", "user-1", "rest-1", {}, "PLACED", 50);
            const driverId = "driver-789";
            expect(order.status).toBe("PLACED");
            order.accept();
            expect(order.status).toBe("ACCEPTED");
            order.startPreparing();
            expect(order.status).toBe("PREPARING");
            order.markAsReadyForPickup();
            expect(order.status).toBe("READY_FOR_PICKUP");
            order.assignDriver(driverId);
            expect(order.driverId).toBe(driverId);
            order.markAsPickedUp();
            expect(order.status).toBe("PICKED_UP");
            order.markAsOnTheWay();
            expect(order.status).toBe("ON_THE_WAY");
            order.markAsDelivered();
            expect(order.status).toBe("DELIVERED");
        });
    });
});
//# sourceMappingURL=Order.spec.js.map