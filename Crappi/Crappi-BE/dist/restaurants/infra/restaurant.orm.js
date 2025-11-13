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
exports.RestaurantOrm = void 0;
const typeorm_1 = require("typeorm");
const menuitem_orm_1 = require("./menuitem.orm");
let RestaurantOrm = class RestaurantOrm {
};
exports.RestaurantOrm = RestaurantOrm;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], RestaurantOrm.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], RestaurantOrm.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)("text", { array: true, default: "{}" }),
    __metadata("design:type", Array)
], RestaurantOrm.prototype, "categories", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float", default: 0 }),
    __metadata("design:type", Number)
], RestaurantOrm.prototype, "ratingAvg", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], RestaurantOrm.prototype, "isOpen", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], RestaurantOrm.prototype, "ownerId", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => menuitem_orm_1.MenuItemOrm, (mi) => mi.restaurant),
    __metadata("design:type", Array)
], RestaurantOrm.prototype, "menu", void 0);
exports.RestaurantOrm = RestaurantOrm = __decorate([
    (0, typeorm_1.Entity)("restaurants")
], RestaurantOrm);
//# sourceMappingURL=restaurant.orm.js.map