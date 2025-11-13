import { Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { CART_REPOSITORY, CartRepository } from "../../domain/repositories/CartRepository.port";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CartItemOrm } from "../../infra/typeorm/CartItem.orm-entity";
import { CartOrm } from "../../infra/typeorm/Cart.orm-entity";
@Injectable()
export class UpdateCartItemUseCase {
    constructor(
    @Inject(CART_REPOSITORY)
    private readonly cartRepo: CartRepository, 
    @InjectRepository(CartItemOrm)
    private readonly itemRepo: Repository<CartItemOrm>, 
    @InjectRepository(CartOrm)
    private readonly cartRepoOrm: Repository<CartOrm>) { }
    async execute(itemId: string, quantity: number, userId: string) {
        const item = await this.itemRepo.findOne({
            where: { id: itemId }
        });
        if (!item) {
            throw new NotFoundException("Cart item not found");
        }
        const cart = await this.cartRepoOrm.findOne({ where: { id: item.cartId } });
        if (!cart || cart.userId !== userId) {
            throw new ForbiddenException("You do not have permission to update this cart item");
        }
        const updatedItem = await this.cartRepo.updateItem(itemId, { quantity });
        if (!updatedItem) {
            throw new NotFoundException("Cart item not found");
        }
        return updatedItem;
    }
}
