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
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const address_orm_1 = require("./address.orm");
class AddressDto {
}
function devUserId() {
    return 'demo-buyer-1';
}
let AddressesController = class AddressesController {
    constructor(repo) {
        this.repo = repo;
    }
    async list() {
        return this.repo.find({ where: { userId: devUserId() } });
    }
    async add(dto) {
        const addr = this.repo.create({ ...dto, userId: devUserId(), isDefault: !!dto.isDefault });
        if (addr.isDefault)
            await this.repo.update({ userId: addr.userId, isDefault: true }, { isDefault: false });
        return this.repo.save(addr);
    }
};
exports.AddressesController = AddressesController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AddressesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AddressDto]),
    __metadata("design:returntype", Promise)
], AddressesController.prototype, "add", null);
exports.AddressesController = AddressesController = __decorate([
    (0, common_1.Controller)('me/addresses'),
    __param(0, (0, typeorm_1.InjectRepository)(address_orm_1.AddressOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AddressesController);
//# sourceMappingURL=addresses.controller.js.map