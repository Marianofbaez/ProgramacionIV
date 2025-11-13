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
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderOrm = void 0;
const typeorm_1 = require("typeorm");
const orderitem_orm_1 = require("./orderitem.orm");
let OrderOrm = class OrderOrm {
};
exports.OrderOrm = OrderOrm;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], OrderOrm.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], OrderOrm.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], OrderOrm.prototype, "restaurantId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], OrderOrm.prototype, "addressSnapshot", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar' }),
    __metadata("design:type", String)
], OrderOrm.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'float' }),
    __metadata("design:type", Number)
], OrderOrm.prototype, "total", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], OrderOrm.prototype, "driverId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: 'AUTHORIZED' }),
    __metadata("design:type", String)
], OrderOrm.prototype, "paymentStatus", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => orderitem_orm_1.OrderItemOrm, (oi) => oi.order),
    __metadata("design:type", Array)
], OrderOrm.prototype, "items", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], OrderOrm.prototype, "createdAt", void 0);
exports.OrderOrm = OrderOrm = __decorate([
    (0, typeorm_1.Entity)('orders')
], OrderOrm);
//# sourceMappingURL=order.orm.js.map