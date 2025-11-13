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
exports.AddressesController = void 0;
const common_1 = require("@nestjs/common");
const ListMyAddresses_usecase_1 = require("../../app/use-cases/ListMyAddresses.usecase");
const AddMyAddress_usecase_1 = require("../../app/use-cases/AddMyAddress.usecase");
const add_address_dto_1 = require("../../app/dtos/add-address.dto");
const auth_1 = require("../../../core/auth");
let AddressesController = class AddressesController {
    constructor(listAddressesUseCase, addAddressUseCase) {
        this.listAddressesUseCase = listAddressesUseCase;
        this.addAddressUseCase = addAddressUseCase;
    }
    async list(req) {
        const userId = req.user.sub;
        return this.listAddressesUseCase.execute(userId);
    }
    async add(req, dto) {
        const userId = req.user.sub;
        return this.addAddressUseCase.execute(userId, dto);
    }
};
exports.AddressesController = AddressesController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AddressesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, add_address_dto_1.AddAddressDto]),
    __metadata("design:returntype", Promise)
], AddressesController.prototype, "add", null);
exports.AddressesController = AddressesController = __decorate([
    (0, common_1.Controller)("me/addresses"),
    (0, common_1.UseGuards)(auth_1.JwtAuthGuard),
    __metadata("design:paramtypes", [ListMyAddresses_usecase_1.ListMyAddressesUseCase, AddMyAddress_usecase_1.AddMyAddressUseCase])
], AddressesController);
//# sourceMappingURL=addresses.controller.js.map