import { Payment } from "../entities/Payment";
export const PAYMENT_REPOSITORY = "PAYMENT_REPOSITORY";
export interface PaymentRepository {
    findById(id: string): Promise<Payment | null>;
    findByOrderId(orderId: string): Promise<Payment[]>;
    save(payment: Payment): Promise<Payment>;
}
