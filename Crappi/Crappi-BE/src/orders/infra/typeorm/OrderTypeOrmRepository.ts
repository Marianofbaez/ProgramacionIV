import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { OrderRepository } from "../../domain/repositories/OrderRepository.port";
import { OrderOrm } from "./Order.orm-entity";
import { OrderItemOrm } from "./OrderItem.orm-entity";
import { Order, OrderItem, OrderStatus } from "../../domain/entities/Order";
@Injectable()
export class OrderTypeOrmRepository implements OrderRepository {
    constructor(
    @InjectRepository(OrderOrm)
    private readonly orderRepo: Repository<OrderOrm>, 
    @InjectRepository(OrderItemOrm)
    private readonly itemRepo: Repository<OrderItemOrm>) { }
    async createOrder(order: Order, items: OrderItem[]): Promise<Order> {
        const created = this.orderRepo.create({
            id: order.id,
            userId: order.userId,
            restaurantId: order.restaurantId,
            addressSnapshot: order.addressSnapshot,
            status: order.status,
            total: order.total,
            driverId: order.driverId
        });
        const saved = await this.orderRepo.save(created);
        for (const item of items) {
            await this.itemRepo.save(this.itemRepo.create({
                id: item.id,
                orderId: saved.id,
                menuItemId: item.menuItemId,
                nameSnapshot: item.nameSnapshot,
                unitPriceSnapshot: item.unitPriceSnapshot,
                quantity: item.quantity
            }));
        }
        return this.toDomain(saved);
    }
    async findById(id: string): Promise<(Order & {
        items?: OrderItem[];
    }) | null> {
        const orderOrm = await this.orderRepo.findOne({ where: { id } });
        if (!orderOrm)
            return null;
        const itemsOrm = await this.itemRepo.find({ where: { orderId: id } });
        const domain = this.toDomain(orderOrm);
        return Object.assign(domain, { items: itemsOrm.map(this.itemToDomain.bind(this)) });
    }
    async findByUser(userId: string): Promise<Order[]> {
        const ordersOrm = await this.orderRepo.find({ where: { userId } });
        return ordersOrm.map(this.toDomain);
    }
    async findByRestaurantId(restaurantId: string): Promise<Order[]> {
        const ordersOrm = await this.orderRepo.find({ where: { restaurantId } });
        return ordersOrm.map(this.toDomain);
    }
    async findByStatus(status: OrderStatus): Promise<Order[]> {
        const ordersOrm = await this.orderRepo.find({ where: { status } });
        return ordersOrm.map(this.toDomain);
    }
    async findByDriverIdAndStatus(driverId: string, status: OrderStatus): Promise<Order[]> {
        const ordersOrm = await this.orderRepo.find({ where: { driverId, status } });
        return ordersOrm.map(this.toDomain);
    }
    async save(order: Order): Promise<Order> {
        await this.orderRepo.update(order.id, {
            status: order.status,
            driverId: order.driverId,
            total: order.total
        });
        const updated = await this.orderRepo.findOne({ where: { id: order.id } });
        return this.toDomain(updated!);
    }
    private toDomain(orm: OrderOrm): Order {
        return new Order(orm.id, orm.userId, orm.restaurantId, orm.addressSnapshot, orm.status, orm.total, orm.driverId, orm.createdAt);
    }
    private itemToDomain(orm: OrderItemOrm): OrderItem {
        return new OrderItem(orm.id, orm.orderId, orm.menuItemId, orm.nameSnapshot, orm.unitPriceSnapshot, orm.quantity);
    }
}
