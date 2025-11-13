import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CART_REPOSITORY, CartRepository } from "../../domain/repositories/CartRepository.port";
import { CartItem } from "../../domain/entities/Cart";
import { MenuItemOrm } from "../../../restaurants/infra/menuitem.orm";
@Injectable()
export class AddItemToCartUseCase {
    constructor(
    @Inject(CART_REPOSITORY)
    private readonly cartRepo: CartRepository, 
    @InjectRepository(MenuItemOrm)
    private readonly menuRepo: Repository<MenuItemOrm>) { }
    async execute(userId: string, menuItemId: string, quantity: number) {
        let cart = await this.cartRepo.findByUserId(userId);
        if (!cart) {
            cart = await this.cartRepo.createCart(userId);
        }
        const menuItem = await this.menuRepo.findOne({ where: { id: menuItemId } });
        if (!menuItem) {
            throw new NotFoundException("Menu item not found");
        }
        const newItem = new CartItem("", cart.id, menuItem.id, quantity, menuItem.price);
        const savedItem = await this.cartRepo.addItem(newItem);
        return savedItem;
    }
}
