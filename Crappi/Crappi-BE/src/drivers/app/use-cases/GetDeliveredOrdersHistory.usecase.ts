import { Inject, Injectable } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../../../orders/domain/repositories/OrderRepository.port";
@Injectable()
export class GetDeliveredOrdersHistoryUseCase {
    constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(driverId: string) {
        const deliveredOrders = await this.orderRepo.findByDriverIdAndStatus(driverId, "DELIVERED");
        const ordersWithDetails = await Promise.all(deliveredOrders.map(async (order) => {
            const orderWithItems = await this.orderRepo.findById(order.id);
            return {
                id: order.id,
                orderId: order.id,
                total: order.total,
                earnings: order.total * 0.2,
                completedAt: order.createdAt,
                items: orderWithItems?.items || [],
                restaurantId: order.restaurantId,
                userId: order.userId
            };
        }));
        return ordersWithDetails.sort((a, b) => {
            const dateA = a.completedAt ? new Date(a.completedAt).getTime() : 0;
            const dateB = b.completedAt ? new Date(b.completedAt).getTime() : 0;
            return dateB - dateA;
        });
    }
}
