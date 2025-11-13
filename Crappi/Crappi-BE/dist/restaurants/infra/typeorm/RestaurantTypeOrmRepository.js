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
exports.RestaurantTypeOrmRepository = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const common_1 = require("@nestjs/common");
const restaurant_orm_1 = require("../restaurant.orm");
const menuitem_orm_1 = require("../menuitem.orm");
const Restaurant_1 = require("../../domain/entities/Restaurant");
const MenuItem_1 = require("../../domain/entities/MenuItem");
function restOrmToDomain(r) {
    return new Restaurant_1.Restaurant(r.id, r.name, r.categories || [], r.ratingAvg, r.isOpen, r.ownerId);
}
function menuOrmToDomain(m) {
    return new MenuItem_1.MenuItem(m.id, m.name, m.description, m.price, m.isAvailable, m.restaurantId);
}
let RestaurantTypeOrmRepository = class RestaurantTypeOrmRepository {
    constructor(restRepo, menuRepo) {
        this.restRepo = restRepo;
        this.menuRepo = menuRepo;
    }
    async search(query) {
        if (!query) {
            const list = await this.restRepo.find();
            return list.map(restOrmToDomain);
        }
        const list = await this.restRepo.find({
            where: {
                name: (0, typeorm_2.ILike)(`%${query}%`)
            }
        });
        return list.map(restOrmToDomain);
    }
    async getMenu(restaurantId) {
        const items = await this.menuRepo.find({ where: { restaurantId, isAvailable: true } });
        return items.map(menuOrmToDomain);
    }
    async createMenuItem(data) {
        const toCreate = this.menuRepo.create({ ...data });
        const saved = await this.menuRepo.save(toCreate);
        return menuOrmToDomain(saved);
    }
    async updateMenuItem(id, patch) {
        await this.menuRepo.update(id, patch);
        const m = await this.menuRepo.findOne({ where: { id } });
        return m ? menuOrmToDomain(m) : null;
    }
    async findByOwnerId(ownerId) {
        const rest = await this.restRepo.findOne({ where: { ownerId } });
        return rest ? restOrmToDomain(rest) : null;
    }
    async create(restaurant) {
        const toCreate = this.restRepo.create({
            id: restaurant.id,
            name: restaurant.name,
            categories: restaurant.categories,
            ratingAvg: restaurant.ratingAvg,
            isOpen: restaurant.isOpen,
            ownerId: restaurant.ownerId
        });
        const saved = await this.restRepo.save(toCreate);
        return restOrmToDomain(saved);
    }
    async updateRestaurant(id, patch) {
        await this.restRepo.update(id, patch);
        const updated = await this.restRepo.findOne({ where: { id } });
        return updated ? restOrmToDomain(updated) : null;
    }
};
exports.RestaurantTypeOrmRepository = RestaurantTypeOrmRepository;
exports.RestaurantTypeOrmRepository = RestaurantTypeOrmRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(restaurant_orm_1.RestaurantOrm)),
    __param(1, (0, typeorm_1.InjectRepository)(menuitem_orm_1.MenuItemOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], RestaurantTypeOrmRepository);
//# sourceMappingURL=RestaurantTypeOrmRepository.js.map