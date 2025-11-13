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
exports.DriverTypeOrmRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const DriverProfile_orm_entity_1 = require("./DriverProfile.orm-entity");
const DriverProfile_1 = require("../../domain/entities/DriverProfile");
let DriverTypeOrmRepository = class DriverTypeOrmRepository {
    constructor(repo) {
        this.repo = repo;
    }
    async findByUserId(userId) {
        const driverOrm = await this.repo.findOne({ where: { userId } });
        return driverOrm ? this.toDomain(driverOrm) : null;
    }
    async findById(id) {
        const driverOrm = await this.repo.findOne({ where: { id } });
        return driverOrm ? this.toDomain(driverOrm) : null;
    }
    async save(driver) {
        const existing = await this.repo.findOne({ where: { id: driver.id } });
        if (existing) {
            await this.repo.update(driver.id, {
                isAvailable: driver.isAvailable
            });
            const updated = await this.repo.findOne({ where: { id: driver.id } });
            return this.toDomain(updated);
        }
        else {
            const created = this.repo.create({
                id: driver.id,
                userId: driver.userId,
                isAvailable: driver.isAvailable
            });
            const saved = await this.repo.save(created);
            return this.toDomain(saved);
        }
    }
    toDomain(orm) {
        return new DriverProfile_1.DriverProfile(orm.id, orm.userId, orm.isAvailable, orm.createdAt);
    }
};
exports.DriverTypeOrmRepository = DriverTypeOrmRepository;
exports.DriverTypeOrmRepository = DriverTypeOrmRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(DriverProfile_orm_entity_1.DriverProfileOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], DriverTypeOrmRepository);
//# sourceMappingURL=DriverTypeOrmRepository.js.map