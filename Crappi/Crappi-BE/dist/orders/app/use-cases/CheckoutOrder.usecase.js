"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckoutOrderUseCase = void 0;
const common_1 = require("@nestjs/common");
const CartRepository_port_1 = require("../../../cart/domain/repositories/CartRepository.port");
const OrderRepository_port_1 = require("../../domain/repositories/OrderRepository.port");
const AddressRepository_port_1 = require("../../../addresses/domain/repositories/AddressRepository.port");
const PaymentRepository_port_1 = require("../../../wallet/domain/repositories/PaymentRepository.port");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const menuitem_orm_1 = require("../../../restaurants/infra/menuitem.orm");
const NotFoundError_1 = require("../../../core/errors/NotFoundError");
const ValidationError_1 = require("../../../core/errors/ValidationError");
const Order_1 = require("../../domain/entities/Order");
const Payment_1 = require("../../../wallet/domain/entities/Payment");
const OrderDomainService_1 = require("../../domain/services/OrderDomainService");
const uuid_1 = require("uuid");
const Order_mapper_1 = require("../mappers/Order.mapper");
let CheckoutOrderUseCase = class CheckoutOrderUseCase {
    constructor(cartRepo, orderRepo, addressRepo, paymentRepo, menuRepo, orderDomainService) {
        this.cartRepo = cartRepo;
        this.orderRepo = orderRepo;
        this.addressRepo = addressRepo;
        this.paymentRepo = paymentRepo;
        this.menuRepo = menuRepo;
        this.orderDomainService = orderDomainService;
    }
    async execute(userId, dto) {
        const cart = await this.cartRepo.findByUserId(userId);
        if (!cart || cart.items.length === 0) {
            throw new ValidationError_1.ValidationError("Cart is empty", { userId });
        }
        const address = await this.addressRepo.findById(dto.addressId);
        if (!address || address.userId !== userId) {
            throw new NotFoundError_1.NotFoundError("Address not found", { addressId: dto.addressId });
        }
        const orderItems = [];
        let subtotal = 0;
        for (const cartItem of cart.items) {
            const menuItem = await this.menuRepo.findOne({ where: { id: cartItem.menuItemId } });
            if (!menuItem) {
                throw new NotFoundError_1.NotFoundError("Menu item not found", { menuItemId: cartItem.menuItemId });
            }
            const price = cartItem.unitPriceSnapshot;
            subtotal += price * cartItem.quantity;
            orderItems.push(new Order_1.OrderItem((0, uuid_1.v4)(), "", menuItem.id, menuItem.name, price, cartItem.quantity));
        }
        const deliveryFee = this.orderDomainService.calculateDeliveryFee(subtotal);
        const taxes = this.orderDomainService.calculateTaxes(subtotal);
        const total = this.orderDomainService.calculateTotal(subtotal, deliveryFee, taxes);
        const order = new Order_1.Order((0, uuid_1.v4)(), userId, dto.restaurantId, address, "PLACED", total);
        const createdOrder = await this.orderRepo.createOrder(order, orderItems);
        const payment = new Payment_1.Payment((0, uuid_1.v4)(), createdOrder.id, total, "AUTHORIZED", "MOCK", `AUTH-${createdOrder.id}`);
        await this.paymentRepo.save(payment);
        await this.cartRepo.clearCart(cart.id);
        return (0, Order_mapper_1.toOrderDto)(createdOrder, orderItems);
    }
};
exports.CheckoutOrderUseCase = CheckoutOrderUseCase;
exports.CheckoutOrderUseCase = CheckoutOrderUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(CartRepository_port_1.CART_REPOSITORY)),
    __param(1, (0, common_1.Inject)(OrderRepository_port_1.ORDER_REPOSITORY)),
    __param(2, (0, common_1.Inject)(AddressRepository_port_1.ADDRESS_REPOSITORY)),
    __param(3, (0, common_1.Inject)(PaymentRepository_port_1.PAYMENT_REPOSITORY)),
    __param(4, (0, typeorm_1.InjectRepository)(menuitem_orm_1.MenuItemOrm)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, typeorm_2.Repository, OrderDomainService_1.OrderDomainService])
], CheckoutOrderUseCase);
//# sourceMappingURL=CheckoutOrder.usecase.js.map