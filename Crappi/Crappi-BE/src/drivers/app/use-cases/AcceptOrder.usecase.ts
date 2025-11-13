import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../../../orders/domain/repositories/OrderRepository.port";
@Injectable()
export class AcceptOrderUseCase {
    constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(orderId: string, driverId: string) {
        const order = await this.orderRepo.findById(orderId);
        if (!order) {
            throw new NotFoundException("Order not found");
        }
        order.assignDriver(driverId);
        order.markAsPickedUp();
        return this.orderRepo.save(order);
    }
}
