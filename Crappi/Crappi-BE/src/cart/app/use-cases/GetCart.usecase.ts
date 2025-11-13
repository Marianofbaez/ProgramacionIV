import { Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CART_REPOSITORY, CartRepository } from "../../domain/repositories/CartRepository.port";
import { CartResponseDto } from "../dtos/cart-response.dto";
import { MenuItemOrm } from "../../../restaurants/infra/menuitem.orm";
@Injectable()
export class GetCartUseCase {
    constructor(
    @Inject(CART_REPOSITORY)
    private readonly cartRepo: CartRepository, 
    @InjectRepository(MenuItemOrm)
    private readonly menuRepo: Repository<MenuItemOrm>) { }
    async execute(userId: string): Promise<CartResponseDto> {
        let cart = await this.cartRepo.findByUserId(userId);
        if (!cart) {
            cart = await this.cartRepo.createCart(userId);
        }
        const items = await this.cartRepo.listItems(cart.id);
        const itemsWithNames = await Promise.all(items.map(async (item) => {
            const menuItem = await this.menuRepo.findOne({ where: { id: item.menuItemId } });
            return {
                ...item,
                name: menuItem?.name || "Item no disponible"
            };
        }));
        const subtotal = items.reduce((sum, item) => sum + item.unitPriceSnapshot * item.quantity, 0);
        const deliveryFee = 1.99;
        const taxes = 0;
        const total = +(subtotal + deliveryFee).toFixed(2);
        return {
            cartId: cart.id,
            items: itemsWithNames.map(item => ({
                id: item.id,
                menuItemId: item.menuItemId,
                name: item.name,
                quantity: item.quantity,
                unitPrice: item.unitPriceSnapshot
            })),
            subtotal,
            deliveryFee,
            taxes,
            total
        };
    }
}
