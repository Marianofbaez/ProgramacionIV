import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../../../orders/domain/repositories/OrderRepository.port";
@Injectable()
export class DriverSetStatusUseCase {
    constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(orderId: string, status: string) {
        const order = await this.orderRepo.findById(orderId);
        if (!order) {
            throw new NotFoundException("Order not found");
        }
        switch (status) {
            case "PICKED_UP":
                order.markAsPickedUp();
                break;
            case "ON_THE_WAY":
                order.markAsOnTheWay();
                break;
            case "DELIVERED":
                order.markAsDelivered();
                break;
            default:
                throw new Error("Invalid status");
        }
        return this.orderRepo.save(order);
    }
}
