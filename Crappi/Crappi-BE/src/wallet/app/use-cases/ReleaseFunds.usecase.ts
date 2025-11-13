import { Inject, Injectable, ForbiddenException } from "@nestjs/common";
import { PAYMENT_REPOSITORY, PaymentRepository } from "../../domain/repositories/PaymentRepository.port";
import { ORDER_REPOSITORY, OrderRepository } from "../../../orders/domain/repositories/OrderRepository.port";
import { Payment } from "../../domain/entities/Payment";
import { v4 as uuidv4 } from "uuid";
@Injectable()
export class ReleaseFundsUseCase {
    constructor(
    @Inject(PAYMENT_REPOSITORY)
    private readonly paymentRepo: PaymentRepository, 
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository) { }
    async execute(orderId: string, amount: number, userId: string) {
        const order = await this.orderRepo.findById(orderId);
        if (!order) {
            throw new ForbiddenException("Order not found");
        }
        if (order.userId !== userId) {
            throw new ForbiddenException("You do not have permission to release funds for this order");
        }
        const payment = new Payment(uuidv4(), orderId, amount, "RELEASED", "MOCK", "REL");
        return this.paymentRepo.save(payment);
    }
}
