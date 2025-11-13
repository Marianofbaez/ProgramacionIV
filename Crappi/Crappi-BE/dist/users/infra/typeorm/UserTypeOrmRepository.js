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
exports.UserTypeOrmRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const User_orm_entity_1 = require("./User.orm-entity");
const User_1 = require("../../domain/entities/User");
let UserTypeOrmRepository = class UserTypeOrmRepository {
    constructor(repo) {
        this.repo = repo;
    }
    async findById(id) {
        const orm = await this.repo.findOne({ where: { id } });
        return orm ? this.toDomain(orm) : null;
    }
    async findByEmail(email) {
        const orm = await this.repo.findOne({ where: { email } });
        return orm ? this.toDomain(orm) : null;
    }
    async save(user) {
        const existing = await this.repo.findOne({ where: { id: user.id } });
        if (existing) {
            await this.repo.update(user.id, {
                name: user.name,
                role: user.role,
                phone: user.phone
            });
            const updated = await this.repo.findOne({ where: { id: user.id } });
            return this.toDomain(updated);
        }
        else {
            const orm = this.repo.create({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone
            });
            const saved = await this.repo.save(orm);
            return this.toDomain(saved);
        }
    }
    toDomain(orm) {
        return new User_1.User(orm.id, orm.name, orm.email, orm.role, orm.phone, orm.createdAt);
    }
};
exports.UserTypeOrmRepository = UserTypeOrmRepository;
exports.UserTypeOrmRepository = UserTypeOrmRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(User_orm_entity_1.UserOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UserTypeOrmRepository);
//# sourceMappingURL=UserTypeOrmRepository.js.map