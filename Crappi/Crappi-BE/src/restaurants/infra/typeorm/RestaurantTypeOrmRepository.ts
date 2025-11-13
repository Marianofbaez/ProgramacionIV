import { InjectRepository } from "@nestjs/typeorm";
import { Repository, ILike } from "typeorm";
import { Injectable } from "@nestjs/common";
import { RestaurantRepository } from "../../domain/repositories/RestaurantRepository.port";
import { RestaurantOrm } from "../restaurant.orm";
import { MenuItemOrm } from "../menuitem.orm";
import { Restaurant } from "../../domain/entities/Restaurant";
import { MenuItem } from "../../domain/entities/MenuItem";
function restOrmToDomain(r: RestaurantOrm): Restaurant {
    return new Restaurant(r.id, r.name, r.categories || [], r.ratingAvg, r.isOpen, r.ownerId);
}
function menuOrmToDomain(m: MenuItemOrm): MenuItem {
    return new MenuItem(m.id, m.name, m.description, m.price, m.isAvailable, m.restaurantId);
}
@Injectable()
export class RestaurantTypeOrmRepository implements RestaurantRepository {
    constructor(
    @InjectRepository(RestaurantOrm)
    private restRepo: Repository<RestaurantOrm>, 
    @InjectRepository(MenuItemOrm)
    private menuRepo: Repository<MenuItemOrm>) { }
    async search(query?: string) {
        if (!query) {
            const list = await this.restRepo.find();
            return list.map(restOrmToDomain);
        }
        const list = await this.restRepo.find({
            where: {
                name: ILike(`%${query}%`)
            }
        });
        return list.map(restOrmToDomain);
    }
    async getMenu(restaurantId: string) {
        const items = await this.menuRepo.find({ where: { restaurantId, isAvailable: true } });
        return items.map(menuOrmToDomain);
    }
    async createMenuItem(data: Partial<MenuItem> & {
        restaurantId: string;
    }) {
        const toCreate = this.menuRepo.create({ ...data } as Partial<MenuItemOrm>);
        const saved = await this.menuRepo.save(toCreate as MenuItemOrm);
        return menuOrmToDomain(saved);
    }
    async updateMenuItem(id: string, patch: Partial<MenuItem>) {
        await this.menuRepo.update(id, patch as Partial<MenuItemOrm>);
        const m = await this.menuRepo.findOne({ where: { id } });
        return m ? menuOrmToDomain(m) : null;
    }
    async findByOwnerId(ownerId: string): Promise<Restaurant | null> {
        const rest = await this.restRepo.findOne({ where: { ownerId } });
        return rest ? restOrmToDomain(rest) : null;
    }
    async create(restaurant: Restaurant): Promise<Restaurant> {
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
    async updateRestaurant(id: string, patch: Partial<Restaurant>): Promise<Restaurant | null> {
        await this.restRepo.update(id, patch as Partial<RestaurantOrm>);
        const updated = await this.restRepo.findOne({ where: { id } });
        return updated ? restOrmToDomain(updated) : null;
    }
}
