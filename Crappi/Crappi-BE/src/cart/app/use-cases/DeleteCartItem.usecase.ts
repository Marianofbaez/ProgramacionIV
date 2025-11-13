import { Inject, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CartItemOrm } from "../../infra/typeorm/CartItem.orm-entity";
import { CartOrm } from "../../infra/typeorm/Cart.orm-entity";
@Injectable()
export class DeleteCartItemUseCase {
    constructor(
    @InjectRepository(CartItemOrm)
    private readonly itemRepo: Repository<CartItemOrm>, 
    @InjectRepository(CartOrm)
    private readonly cartRepoOrm: Repository<CartOrm>) { }
    async execute(itemId: string, userId: string) {
        const item = await this.itemRepo.findOne({
            where: { id: itemId }
        });
        if (!item) {
            throw new NotFoundException("Cart item not found");
        }
        const cart = await this.cartRepoOrm.findOne({ where: { id: item.cartId } });
        if (!cart || cart.userId !== userId) {
            throw new ForbiddenException("You do not have permission to delete this cart item");
        }
        await this.itemRepo.delete(itemId);
        return { success: true };
    }
}
