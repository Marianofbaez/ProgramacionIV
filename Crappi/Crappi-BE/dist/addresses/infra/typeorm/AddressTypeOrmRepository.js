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
exports.AddressTypeOrmRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Address_orm_entity_1 = require("./Address.orm-entity");
const Address_1 = require("../../domain/entities/Address");
let AddressTypeOrmRepository = class AddressTypeOrmRepository {
    constructor(repo) {
        this.repo = repo;
    }
    async findByUserId(userId) {
        const addressesOrm = await this.repo.find({ where: { userId } });
        return addressesOrm.map(this.toDomain);
    }
    async findById(id) {
        const addressOrm = await this.repo.findOne({ where: { id } });
        return addressOrm ? this.toDomain(addressOrm) : null;
    }
    async save(address) {
        const existing = await this.repo.findOne({ where: { id: address.id } });
        if (existing) {
            await this.repo.update(address.id, {
                label: address.label,
                street: address.street,
                city: address.city,
                lat: address.lat,
                lng: address.lng,
                isDefault: address.isDefault
            });
            const updated = await this.repo.findOne({ where: { id: address.id } });
            return this.toDomain(updated);
        }
        else {
            const created = this.repo.create({
                id: address.id,
                userId: address.userId,
                label: address.label,
                street: address.street,
                city: address.city,
                lat: address.lat,
                lng: address.lng,
                isDefault: address.isDefault
            });
            const saved = await this.repo.save(created);
            return this.toDomain(saved);
        }
    }
    async unmarkAllAsDefault(userId) {
        await this.repo.update({ userId, isDefault: true }, { isDefault: false });
    }
    toDomain(orm) {
        return new Address_1.Address(orm.id, orm.userId, orm.label, orm.street, orm.city, orm.isDefault, orm.lat, orm.lng);
    }
};
exports.AddressTypeOrmRepository = AddressTypeOrmRepository;
exports.AddressTypeOrmRepository = AddressTypeOrmRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Address_orm_entity_1.AddressOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AddressTypeOrmRepository);
//# sourceMappingURL=AddressTypeOrmRepository.js.map