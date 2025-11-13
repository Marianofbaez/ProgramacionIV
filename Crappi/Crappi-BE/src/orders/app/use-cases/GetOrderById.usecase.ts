import { Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../../domain/repositories/OrderRepository.port";
import { toOrderDto } from "../mappers/Order.mapper";
@Injectable()
export class GetOrderByIdUseCase {
    constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(orderId: string, userId: string) {
        const order = await this.orderRepo.findById(orderId);
        if (!order) {
            throw new NotFoundException("Order not found");
        }
        if (order.userId !== userId) {
            throw new ForbiddenException("You do not have permission to view this order");
        }
        const items = Array.isArray(order.items) ? order.items : [];
        return toOrderDto(order, items);
    }
}
