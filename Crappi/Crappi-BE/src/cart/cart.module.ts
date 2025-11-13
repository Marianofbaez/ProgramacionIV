import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CartController } from "./infra/controllers/cart.controller";
import { CartOrm } from "./infra/typeorm/Cart.orm-entity";
import { CartItemOrm } from "./infra/typeorm/CartItem.orm-entity";
import { MenuItemOrm } from "../restaurants/infra/menuitem.orm";
import { CART_REPOSITORY } from "./domain/repositories/CartRepository.port";
import { CartTypeOrmRepository } from "./infra/typeorm/CartTypeOrmRepository";
import { AddItemToCartUseCase } from "./app/use-cases/AddItemToCart.usecase";
import { GetCartUseCase } from "./app/use-cases/GetCart.usecase";
import { UpdateCartItemUseCase } from "./app/use-cases/UpdateCartItem.usecase";
import { DeleteCartItemUseCase } from "./app/use-cases/DeleteCartItem.usecase";
@Module({
    imports: [
        TypeOrmModule.forFeature([CartOrm, CartItemOrm, MenuItemOrm])
    ],
    controllers: [CartController],
    providers: [
        { provide: CART_REPOSITORY, useClass: CartTypeOrmRepository },
        AddItemToCartUseCase,
        GetCartUseCase,
        UpdateCartItemUseCase,
        DeleteCartItemUseCase
    ],
    exports: [CART_REPOSITORY]
})
export class CartModule {
}
