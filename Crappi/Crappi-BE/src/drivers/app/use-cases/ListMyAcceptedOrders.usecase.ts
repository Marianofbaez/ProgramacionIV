import { Inject, Injectable } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../../../orders/domain/repositories/OrderRepository.port";
import { OrderStatus } from "../../../orders/domain/entities/Order";
@Injectable()
export class ListMyAcceptedOrdersUseCase {
    constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(driverId: string) {
        const acceptedStatuses: OrderStatus[] = ["PICKED_UP", "ON_THE_WAY"];
        const allOrders = await Promise.all(acceptedStatuses.map(status => this.orderRepo.findByStatus(status)));
        const myOrders = allOrders
            .flat()
            .filter(order => order.driverId === driverId);
        return myOrders;
    }
}
