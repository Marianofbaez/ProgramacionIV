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
exports.OrderItemOrm = void 0;
const typeorm_1 = require("typeorm");
const Order_orm_entity_1 = require("./Order.orm-entity");
let OrderItemOrm = class OrderItemOrm {
};
exports.OrderItemOrm = OrderItemOrm;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], OrderItemOrm.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], OrderItemOrm.prototype, "orderId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], OrderItemOrm.prototype, "menuItemId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], OrderItemOrm.prototype, "nameSnapshot", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float" }),
    __metadata("design:type", Number)
], OrderItemOrm.prototype, "unitPriceSnapshot", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], OrderItemOrm.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Order_orm_entity_1.OrderOrm, (o) => o.items, { onDelete: "CASCADE" }),
    __metadata("design:type", Order_orm_entity_1.OrderOrm)
], OrderItemOrm.prototype, "order", void 0);
exports.OrderItemOrm = OrderItemOrm = __decorate([
    (0, typeorm_1.Entity)("order_items")
], OrderItemOrm);
//# sourceMappingURL=OrderItem.orm-entity.js.map