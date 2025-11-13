import { Inject, Injectable } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../../domain/repositories/OrderRepository.port";
import { toOrderDto } from "../mappers/Order.mapper";
@Injectable()
export class GetRestaurantOrdersUseCase {
    constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(restaurantId: string) {
        const orders = await this.orderRepo.findByRestaurantId(restaurantId);
        return Promise.all(orders.map(async (order) => {
            const orderWithItems = await this.orderRepo.findById(order.id);
            const items = Array.isArray(orderWithItems?.items) ? orderWithItems.items : [];
            return toOrderDto(order, items);
        }));
    }
}
