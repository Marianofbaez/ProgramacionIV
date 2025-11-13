import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards, Request } from "@nestjs/common";
import { AddItemToCartUseCase } from "../../app/use-cases/AddItemToCart.usecase";
import { GetCartUseCase } from "../../app/use-cases/GetCart.usecase";
import { UpdateCartItemUseCase } from "../../app/use-cases/UpdateCartItem.usecase";
import { DeleteCartItemUseCase } from "../../app/use-cases/DeleteCartItem.usecase";
import { AddItemDto } from "../../app/dtos/add-item.dto";
import { UpdateItemDto } from "../../app/dtos/update-item.dto";
import { JwtAuthGuard } from "../../../core/auth";
@Controller("cart")
@UseGuards(JwtAuthGuard)
export class CartController {
    constructor(private readonly addItemUseCase: AddItemToCartUseCase, private readonly getCartUseCase: GetCartUseCase, private readonly updateItemUseCase: UpdateCartItemUseCase, private readonly deleteItemUseCase: DeleteCartItemUseCase) { }
    @Post("items")
    async addItem(
    @Request()
    req: any, 
    @Body()
    dto: AddItemDto) {
        const userId = req.user.sub;
        return this.addItemUseCase.execute(userId, dto.menuItemId, dto.quantity);
    }
    @Patch("items/:id")
    async updateItem(
    @Request()
    req: any, 
    @Param("id")
    id: string, 
    @Body()
    dto: UpdateItemDto) {
        const userId = req.user.sub;
        return this.updateItemUseCase.execute(id, dto.quantity, userId);
    }
    @Get()
    async getCart(
    @Request()
    req: any) {
        const userId = req.user.sub;
        return this.getCartUseCase.execute(userId);
    }
    @Delete("items/:id")
    async deleteItem(
    @Request()
    req: any, 
    @Param("id")
    id: string) {
        const userId = req.user.sub;
        return this.deleteItemUseCase.execute(id, userId);
    }
}
