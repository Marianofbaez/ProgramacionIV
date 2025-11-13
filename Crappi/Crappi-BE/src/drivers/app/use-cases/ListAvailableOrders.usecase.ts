import { Inject, Injectable } from "@nestjs/common";
import { ORDER_REPOSITORY, OrderRepository } from "../../../orders/domain/repositories/OrderRepository.port";
@Injectable()
export class ListAvailableOrdersUseCase {
    constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(status: string = "READY_FOR_PICKUP") {
        return this.orderRepo.findByStatus(status as any);
    }
}
