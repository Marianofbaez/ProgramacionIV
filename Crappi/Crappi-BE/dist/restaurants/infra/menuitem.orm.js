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
exports.MenuItemOrm = void 0;
const typeorm_1 = require("typeorm");
const restaurant_orm_1 = require("./restaurant.orm");
let MenuItemOrm = class MenuItemOrm {
};
exports.MenuItemOrm = MenuItemOrm;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], MenuItemOrm.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], MenuItemOrm.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "text", nullable: true }),
    __metadata("design:type", String)
], MenuItemOrm.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float" }),
    __metadata("design:type", Number)
], MenuItemOrm.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], MenuItemOrm.prototype, "isAvailable", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => restaurant_orm_1.RestaurantOrm, (r) => r.menu, { onDelete: "CASCADE" }),
    __metadata("design:type", restaurant_orm_1.RestaurantOrm)
], MenuItemOrm.prototype, "restaurant", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], MenuItemOrm.prototype, "restaurantId", void 0);
exports.MenuItemOrm = MenuItemOrm = __decorate([
    (0, typeorm_1.Entity)("menu_items")
], MenuItemOrm);
//# sourceMappingURL=menuitem.orm.js.map