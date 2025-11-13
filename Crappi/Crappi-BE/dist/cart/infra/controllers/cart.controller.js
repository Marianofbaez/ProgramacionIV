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
exports.CartController = void 0;
const common_1 = require("@nestjs/common");
const AddItemToCart_usecase_1 = require("../../app/use-cases/AddItemToCart.usecase");
const GetCart_usecase_1 = require("../../app/use-cases/GetCart.usecase");
const UpdateCartItem_usecase_1 = require("../../app/use-cases/UpdateCartItem.usecase");
const DeleteCartItem_usecase_1 = require("../../app/use-cases/DeleteCartItem.usecase");
const add_item_dto_1 = require("../../app/dtos/add-item.dto");
const update_item_dto_1 = require("../../app/dtos/update-item.dto");
const auth_1 = require("../../../core/auth");
let CartController = class CartController {
    constructor(addItemUseCase, getCartUseCase, updateItemUseCase, deleteItemUseCase) {
        this.addItemUseCase = addItemUseCase;
        this.getCartUseCase = getCartUseCase;
        this.updateItemUseCase = updateItemUseCase;
        this.deleteItemUseCase = deleteItemUseCase;
    }
    async addItem(req, dto) {
        const userId = req.user.sub;
        return this.addItemUseCase.execute(userId, dto.menuItemId, dto.quantity);
    }
    async updateItem(req, id, dto) {
        const userId = req.user.sub;
        return this.updateItemUseCase.execute(id, dto.quantity, userId);
    }
    async getCart(req) {
        const userId = req.user.sub;
        return this.getCartUseCase.execute(userId);
    }
    async deleteItem(req, id) {
        const userId = req.user.sub;
        return this.deleteItemUseCase.execute(id, userId);
    }
};
exports.CartController = CartController;
__decorate([
    (0, common_1.Post)("items"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, add_item_dto_1.AddItemDto]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "addItem", null);
__decorate([
    (0, common_1.Patch)("items/:id"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)("id")),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, update_item_dto_1.UpdateItemDto]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "updateItem", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "getCart", null);
__decorate([
    (0, common_1.Delete)("items/:id"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "deleteItem", null);
exports.CartController = CartController = __decorate([
    (0, common_1.Controller)("cart"),
    (0, common_1.UseGuards)(auth_1.JwtAuthGuard),
    __metadata("design:paramtypes", [AddItemToCart_usecase_1.AddItemToCartUseCase, GetCart_usecase_1.GetCartUseCase, UpdateCartItem_usecase_1.UpdateCartItemUseCase, DeleteCartItem_usecase_1.DeleteCartItemUseCase])
], CartController);
//# sourceMappingURL=cart.controller.js.map