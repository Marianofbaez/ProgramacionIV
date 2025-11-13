import { Body, Controller, Get, Patch, Post, Param, Inject, UseGuards, Request, NotFoundException, ForbiddenException } from "@nestjs/common";
import { RESTAURANT_REPOSITORY, RestaurantRepository } from "../domain/repositories/RestaurantRepository.port";
import { MenuItem } from "../domain/entities/MenuItem";
import { CreateMenuItemDto } from "../app/dtos/create-menu-item.dto";
import { PatchMenuItemDto } from "../app/dtos/patch-menu-item.dto";
import { UpdateRestaurantDto } from "../app/dtos/update-restaurant.dto";
import { toMenuItemDto } from "../app/mappers/MenuItem.mapper";
import { JwtAuthGuard, RolesGuard, Roles } from "../../core/auth";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { MenuItemOrm } from "../infra/menuitem.orm";
import { GetRestaurantOrdersUseCase } from "../../orders/app/use-cases/GetRestaurantOrders.usecase";
@Controller("vendor")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("VENDOR")
export class VendorMenuController {
    constructor(
    @Inject(RESTAURANT_REPOSITORY)
    private repo: RestaurantRepository, 
    @InjectRepository(MenuItemOrm)
    private menuItemRepo: Repository<MenuItemOrm>, private readonly getRestaurantOrdersUseCase: GetRestaurantOrdersUseCase) { }
    @Get("restaurant")
    async getMyRestaurant(
    @Request()
    req: any) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        return {
            id: restaurant.id,
            name: restaurant.name,
            categories: restaurant.categories,
            ratingAvg: restaurant.ratingAvg,
            isOpen: restaurant.isOpen,
            ownerId: restaurant.ownerId
        };
    }
    @Patch("restaurant")
    async updateMyRestaurant(
    @Request()
    req: any, 
    @Body()
    dto: UpdateRestaurantDto) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        const updated = await this.repo.updateRestaurant(restaurant.id, dto);
        if (!updated) {
            throw new NotFoundException("Error al actualizar el restaurante");
        }
        return {
            id: updated.id,
            name: updated.name,
            categories: updated.categories,
            ratingAvg: updated.ratingAvg,
            isOpen: updated.isOpen,
            ownerId: updated.ownerId
        };
    }
    @Get("menu-items")
    async getMyMenu(
    @Request()
    req: any) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        const menu = await this.repo.getMenu(restaurant.id);
        return menu.map(toMenuItemDto);
    }
    @Post("menu-items")
    async create(
    @Request()
    req: any, 
    @Body()
    dto: CreateMenuItemDto) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        if (dto.restaurantId !== restaurant.id) {
            throw new ForbiddenException("No tienes permiso para agregar items a este restaurante");
        }
        const created = await this.repo.createMenuItem({ ...dto, isAvailable: true });
        return toMenuItemDto(created);
    }
    @Patch("menu-items/:id")
    async patch(
    @Request()
    req: any, 
    @Param("id")
    id: string, 
    @Body()
    dto: PatchMenuItemDto) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        const item = await this.menuItemRepo.findOne({ where: { id } });
        if (!item) {
            throw new NotFoundException("Item no encontrado");
        }
        if (item.restaurantId !== restaurant.id) {
            throw new ForbiddenException("No tienes permiso para modificar este item");
        }
        const patch: Partial<MenuItem> = { ...dto };
        const patched = await this.repo.updateMenuItem(id, patch);
        return patched ? toMenuItemDto(patched) : null;
    }
    @Get("orders")
    async getMyOrders(
    @Request()
    req: any) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        return this.getRestaurantOrdersUseCase.execute(restaurant.id);
    }
}
