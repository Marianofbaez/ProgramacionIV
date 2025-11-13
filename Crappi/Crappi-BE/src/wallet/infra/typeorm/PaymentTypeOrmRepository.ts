import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PaymentOrm } from "./Payment.orm-entity";
import { Payment } from "../../domain/entities/Payment";
import { PaymentRepository } from "../../domain/repositories/PaymentRepository.port";
@Injectable()
export class PaymentTypeOrmRepository implements PaymentRepository {
    constructor(
    @InjectRepository(PaymentOrm)
    private readonly repo: Repository<PaymentOrm>) { }
    async findById(id: string): Promise<Payment | null> {
        const paymentOrm = await this.repo.findOne({ where: { id } });
        return paymentOrm ? this.toDomain(paymentOrm) : null;
    }
    async findByOrderId(orderId: string): Promise<Payment[]> {
        const paymentsOrm = await this.repo.find({ where: { orderId } });
        return paymentsOrm.map(this.toDomain);
    }
    async save(payment: Payment): Promise<Payment> {
        const existing = await this.repo.findOne({ where: { id: payment.id } });
        if (existing) {
            await this.repo.update(payment.id, {
                amount: payment.amount,
                status: payment.status,
                provider: payment.provider,
                trace: payment.trace
            });
            const updated = await this.repo.findOne({ where: { id: payment.id } });
            return this.toDomain(updated!);
        }
        else {
            const created = this.repo.create({
                id: payment.id,
                orderId: payment.orderId,
                amount: payment.amount,
                status: payment.status,
                provider: payment.provider,
                trace: payment.trace
            });
            const saved = await this.repo.save(created);
            return this.toDomain(saved);
        }
    }
    private toDomain(orm: PaymentOrm): Payment {
        return new Payment(orm.id, orm.orderId, orm.amount, orm.status, orm.provider, orm.trace, orm.createdAt);
    }
}
