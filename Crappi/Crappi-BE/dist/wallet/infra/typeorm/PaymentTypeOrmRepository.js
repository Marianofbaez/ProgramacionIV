"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentTypeOrmRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Payment_orm_entity_1 = require("./Payment.orm-entity");
const Payment_1 = require("../../domain/entities/Payment");
let PaymentTypeOrmRepository = class PaymentTypeOrmRepository {
    constructor(repo) {
        this.repo = repo;
    }
    async findById(id) {
        const paymentOrm = await this.repo.findOne({ where: { id } });
        return paymentOrm ? this.toDomain(paymentOrm) : null;
    }
    async findByOrderId(orderId) {
        const paymentsOrm = await this.repo.find({ where: { orderId } });
        return paymentsOrm.map(this.toDomain);
    }
    async save(payment) {
        const existing = await this.repo.findOne({ where: { id: payment.id } });
        if (existing) {
            await this.repo.update(payment.id, {
                amount: payment.amount,
                status: payment.status,
                provider: payment.provider,
                trace: payment.trace
            });
            const updated = await this.repo.findOne({ where: { id: payment.id } });
            return this.toDomain(updated);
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
    toDomain(orm) {
        return new Payment_1.Payment(orm.id, orm.orderId, orm.amount, orm.status, orm.provider, orm.trace, orm.createdAt);
    }
};
exports.PaymentTypeOrmRepository = PaymentTypeOrmRepository;
exports.PaymentTypeOrmRepository = PaymentTypeOrmRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Payment_orm_entity_1.PaymentOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PaymentTypeOrmRepository);
//# sourceMappingURL=PaymentTypeOrmRepository.js.map