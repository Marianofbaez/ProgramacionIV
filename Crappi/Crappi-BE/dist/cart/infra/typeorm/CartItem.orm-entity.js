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
exports.CartItemOrm = void 0;
const typeorm_1 = require("typeorm");
const Cart_orm_entity_1 = require("./Cart.orm-entity");
let CartItemOrm = class CartItemOrm {
};
exports.CartItemOrm = CartItemOrm;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], CartItemOrm.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CartItemOrm.prototype, "cartId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CartItemOrm.prototype, "menuItemId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], CartItemOrm.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float" }),
    __metadata("design:type", Number)
], CartItemOrm.prototype, "unitPriceSnapshot", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Cart_orm_entity_1.CartOrm, (c) => c.items, { onDelete: "CASCADE" }),
    __metadata("design:type", Cart_orm_entity_1.CartOrm)
], CartItemOrm.prototype, "cart", void 0);
exports.CartItemOrm = CartItemOrm = __decorate([
    (0, typeorm_1.Entity)("cart_items")
], CartItemOrm);
//# sourceMappingURL=CartItem.orm-entity.js.map