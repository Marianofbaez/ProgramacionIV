import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CartRepository } from "../../domain/repositories/CartRepository.port";
import { CartOrm } from "./Cart.orm-entity";
import { CartItemOrm } from "./CartItem.orm-entity";
import { Cart, CartItem } from "../../domain/entities/Cart";
@Injectable()
export class CartTypeOrmRepository implements CartRepository {
    constructor(
    @InjectRepository(CartOrm)
    private readonly cartRepo: Repository<CartOrm>, 
    @InjectRepository(CartItemOrm)
    private readonly itemRepo: Repository<CartItemOrm>) { }
    async findByUserId(userId: string): Promise<Cart | null> {
        const cartOrm = await this.cartRepo.findOne({ where: { userId } });
        if (!cartOrm)
            return null;
        const itemsOrm = await this.itemRepo.find({ where: { cartId: cartOrm.id } });
        return new Cart(cartOrm.id, cartOrm.userId, itemsOrm.map(this.itemToDomain));
    }
    async createCart(userId: string): Promise<Cart> {
        const created = this.cartRepo.create({ userId });
        const saved = await this.cartRepo.save(created);
        return new Cart(saved.id, saved.userId, []);
    }
    async addItem(item: CartItem): Promise<CartItem> {
        const toCreate = this.itemRepo.create({
            cartId: item.cartId,
            menuItemId: item.menuItemId,
            quantity: item.quantity,
            unitPriceSnapshot: item.unitPriceSnapshot
        });
        const saved = await this.itemRepo.save(toCreate);
        return this.itemToDomain(saved);
    }
    async updateItem(id: string, patch: Partial<CartItem>): Promise<CartItem | null> {
        await this.itemRepo.update(id, patch);
        const updated = await this.itemRepo.findOne({ where: { id } });
        return updated ? this.itemToDomain(updated) : null;
    }
    async listItems(cartId: string): Promise<CartItem[]> {
        const items = await this.itemRepo.find({ where: { cartId } });
        return items.map(this.itemToDomain);
    }
    async clearCart(cartId: string): Promise<void> {
        await this.itemRepo.delete({ cartId });
    }
    private itemToDomain(orm: CartItemOrm): CartItem {
        return new CartItem(orm.id, orm.cartId, orm.menuItemId, orm.quantity, orm.unitPriceSnapshot);
    }
}
