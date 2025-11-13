import { Inject, Injectable } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../../../orders/domain/repositories/OrderRepository.port";
@Injectable()
export class GetEarningsUseCase {
    constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(driverId: string) {
        const deliveredOrders = await this.orderRepo.findByDriverIdAndStatus(driverId, "DELIVERED");
        const total = deliveredOrders.reduce((sum, order) => sum + order.total * 0.2, 0);
        return {
            driverId,
            count: deliveredOrders.length,
            total: +total.toFixed(2)
        };
    }
}
