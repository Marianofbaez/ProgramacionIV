import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../../domain/repositories/OrderRepository.port";
@Injectable()
export class AdvanceOrderStatusUseCase {
    constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(orderId: string, action: "accept" | "prepare" | "ready") {
        const order = await this.orderRepo.findById(orderId);
        if (!order) {
            throw new NotFoundException("Order not found");
        }
        switch (action) {
            case "accept":
                order.accept();
                break;
            case "prepare":
                order.startPreparing();
                break;
            case "ready":
                order.markAsReadyForPickup();
                break;
            default:
                throw new Error("Invalid action");
        }
        return this.orderRepo.save(order);
    }
}
