"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const AcceptOrder_usecase_1 = require("./AcceptOrder.usecase");
const Order_1 = require("../../../orders/domain/entities/Order");
const common_1 = require("@nestjs/common");
describe("AcceptOrderUseCase", () => {
    let useCase;
    let mockOrderRepo;
    beforeEach(() => {
        mockOrderRepo = {
            findById: jest.fn(),
            findByUser: jest.fn(),
            findByRestaurantId: jest.fn(),
            findByStatus: jest.fn(),
            findByDriverIdAndStatus: jest.fn(),
            createOrder: jest.fn(),
            save: jest.fn(),
        };
        useCase = new AcceptOrder_usecase_1.AcceptOrderUseCase(mockOrderRepo);
    });
    describe("execute", () => {
        it("debe asignar driver y cambiar estado a PICKED_UP cuando la orden existe", async () => {
            const orderId = "order-123";
            const driverId = "driver-456";
            const mockOrder = new Order_1.Order(orderId, "user-1", "rest-1", { street: "Main St" }, "READY_FOR_PICKUP", 50);
            mockOrderRepo.findById.mockResolvedValue(mockOrder);
            mockOrderRepo.save.mockResolvedValue(mockOrder);
            const result = await useCase.execute(orderId, driverId);
            expect(result.driverId).toBe(driverId);
            expect(result.status).toBe("PICKED_UP");
            expect(mockOrderRepo.findById).toHaveBeenCalledWith(orderId);
            expect(mockOrderRepo.save).toHaveBeenCalledWith(mockOrder);
        });
        it("debe lanzar NotFoundException cuando la orden no existe", async () => {
            const orderId = "nonexistent-order";
            const driverId = "driver-456";
            mockOrderRepo.findById.mockResolvedValue(null);
            await expect(useCase.execute(orderId, driverId)).rejects.toThrow(common_1.NotFoundException);
            expect(mockOrderRepo.save).not.toHaveBeenCalled();
        });
        it("debe llamar a save del repositorio exactamente una vez", async () => {
            const orderId = "order-123";
            const driverId = "driver-456";
            const mockOrder = new Order_1.Order(orderId, "user-1", "rest-1", {}, "READY_FOR_PICKUP", 50);
            mockOrderRepo.findById.mockResolvedValue(mockOrder);
            mockOrderRepo.save.mockResolvedValue(mockOrder);
            await useCase.execute(orderId, driverId);
            expect(mockOrderRepo.save).toHaveBeenCalledTimes(1);
        });
    });
});
//# sourceMappingURL=AcceptOrder.usecase.spec.js.map