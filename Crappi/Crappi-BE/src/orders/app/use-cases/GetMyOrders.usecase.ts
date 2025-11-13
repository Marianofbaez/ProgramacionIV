import { Inject, Injectable } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../../domain/repositories/OrderRepository.port";
import { toOrderDto } from "../mappers/Order.mapper";
@Injectable()
export class GetMyOrdersUseCase {
    constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(userId: string) {
        const orders = await this.orderRepo.findByUser(userId);
        return Promise.all(orders.map(async (order) => {
            const orderWithItems = await this.orderRepo.findById(order.id);
            const items = Array.isArray(orderWithItems?.items) ? orderWithItems.items : [];
            return toOrderDto(order, items);
        }));
    }
}
