import { Inject, Injectable } from "@nestjs/common";
import { CART_REPOSITORY, CartRepository } from "../../../cart/domain/repositories/CartRepository.port";
import { ORDER_REPOSITORY, OrderRepository } from "../../domain/repositories/OrderRepository.port";
import { ADDRESS_REPOSITORY, AddressRepository } from "../../../addresses/domain/repositories/AddressRepository.port";
import { PAYMENT_REPOSITORY, PaymentRepository } from "../../../wallet/domain/repositories/PaymentRepository.port";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { MenuItemOrm } from "../../../restaurants/infra/menuitem.orm";
import { NotFoundError } from "../../../core/errors/NotFoundError";
import { ValidationError } from "../../../core/errors/ValidationError";
import { CheckoutDto } from "../dtos/checkout.dto";
import { Order, OrderItem } from "../../domain/entities/Order";
import { Payment } from "../../../wallet/domain/entities/Payment";
import { OrderDomainService } from "../../domain/services/OrderDomainService";
import { v4 as uuidv4 } from "uuid";
import { toOrderDto } from "../mappers/Order.mapper";
@Injectable()
export class CheckoutOrderUseCase {
    constructor(
    @Inject(CART_REPOSITORY)
    private readonly cartRepo: CartRepository, 
    @Inject(ORDER_REPOSITORY)
    private readonly orderRepo: OrderRepository, 
    @Inject(ADDRESS_REPOSITORY)
    private readonly addressRepo: AddressRepository, 
    @Inject(PAYMENT_REPOSITORY)
    private readonly paymentRepo: PaymentRepository, 
    @InjectRepository(MenuItemOrm)
    private readonly menuRepo: Repository<MenuItemOrm>, private readonly orderDomainService: OrderDomainService) { }
    async execute(userId: string, dto: CheckoutDto) {
        const cart = await this.cartRepo.findByUserId(userId);
        if (!cart || cart.items.length === 0) {
            throw new ValidationError("Cart is empty", { userId });
        }
        const address = await this.addressRepo.findById(dto.addressId);
        if (!address || address.userId !== userId) {
            throw new NotFoundError("Address not found", { addressId: dto.addressId });
        }
        const orderItems: OrderItem[] = [];
        let subtotal = 0;
        for (const cartItem of cart.items) {
            const menuItem = await this.menuRepo.findOne({ where: { id: cartItem.menuItemId } });
            if (!menuItem) {
                throw new NotFoundError("Menu item not found", { menuItemId: cartItem.menuItemId });
            }
            const price = cartItem.unitPriceSnapshot;
            subtotal += price * cartItem.quantity;
            orderItems.push(new OrderItem(uuidv4(), "", menuItem.id, menuItem.name, price, cartItem.quantity));
        }
        const deliveryFee = this.orderDomainService.calculateDeliveryFee(subtotal);
        const taxes = this.orderDomainService.calculateTaxes(subtotal);
        const total = this.orderDomainService.calculateTotal(subtotal, deliveryFee, taxes);
        const order = new Order(uuidv4(), userId, dto.restaurantId, address, "PLACED", total);
        const createdOrder = await this.orderRepo.createOrder(order, orderItems);
        const payment = new Payment(uuidv4(), createdOrder.id, total, "AUTHORIZED", "MOCK", `AUTH-${createdOrder.id}`);
        await this.paymentRepo.save(payment);
        await this.cartRepo.clearCart(cart.id);
        return toOrderDto(createdOrder, orderItems);
    }
}
