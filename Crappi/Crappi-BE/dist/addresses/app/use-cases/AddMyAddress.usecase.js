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
exports.AddMyAddressUseCase = void 0;
const common_1 = require("@nestjs/common");
const AddressRepository_port_1 = require("../../domain/repositories/AddressRepository.port");
const Address_1 = require("../../domain/entities/Address");
const uuid_1 = require("uuid");
let AddMyAddressUseCase = class AddMyAddressUseCase {
    constructor(addressRepo) {
        this.addressRepo = addressRepo;
    }
    async execute(userId, dto) {
        if (dto.isDefault) {
            await this.addressRepo.unmarkAllAsDefault(userId);
        }
        const newAddress = new Address_1.Address((0, uuid_1.v4)(), userId, dto.label, dto.street, dto.city, !!dto.isDefault, dto.lat, dto.lng);
        return this.addressRepo.save(newAddress);
    }
};
exports.AddMyAddressUseCase = AddMyAddressUseCase;
exports.AddMyAddressUseCase = AddMyAddressUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(AddressRepository_port_1.ADDRESS_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], AddMyAddressUseCase);
//# sourceMappingURL=AddMyAddress.usecase.js.map