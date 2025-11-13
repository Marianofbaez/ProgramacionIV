"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const OrderDomainService_1 = require("./OrderDomainService");
describe("OrderDomainService", () => {
    let service;
    beforeEach(() => {
        service = new OrderDomainService_1.OrderDomainService();
    });
    describe("calculateDeliveryFee", () => {
        it("debe retornar tarifa fija de $1.99 independientemente del subtotal", () => {
            const subtotal = 50;
            const deliveryFee = service.calculateDeliveryFee(subtotal);
            expect(deliveryFee).toBe(1.99);
        });
        it("debe retornar tarifa fija incluso con subtotal cero", () => {
            const subtotal = 0;
            const deliveryFee = service.calculateDeliveryFee(subtotal);
            expect(deliveryFee).toBe(1.99);
        });
    });
    describe("calculateTaxes", () => {
        it("debe retornar 0 ya que los impuestos fueron removidos", () => {
            const subtotal = 100;
            const taxes = service.calculateTaxes(subtotal);
            expect(taxes).toBe(0);
        });
    });
    describe("calculateTotal", () => {
        it("debe calcular el total sumando subtotal y delivery fee", () => {
            const subtotal = 50;
            const deliveryFee = 1.99;
            const taxes = 0;
            const total = service.calculateTotal(subtotal, deliveryFee, taxes);
            expect(total).toBe(51.99);
        });
        it("debe redondear el total a 2 decimales", () => {
            const subtotal = 33.33;
            const deliveryFee = 1.99;
            const taxes = 0;
            const total = service.calculateTotal(subtotal, deliveryFee, taxes);
            expect(total).toBe(35.32);
            expect(total.toString()).toMatch(/^\d+\.\d{2}$/);
        });
        it("debe manejar correctamente valores con muchos decimales", () => {
            const subtotal = 10.123456789;
            const deliveryFee = 1.99;
            const taxes = 0;
            const total = service.calculateTotal(subtotal, deliveryFee, taxes);
            expect(total).toBe(12.11);
        });
    });
});
//# sourceMappingURL=OrderDomainService.spec.js.map