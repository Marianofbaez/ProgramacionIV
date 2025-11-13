import { Order, OrderItem, OrderStatus } from "../entities/Order";
export const ORDER_REPOSITORY = "ORDER_REPOSITORY";
export interface OrderRepository {
    createOrder(order: Order, items: OrderItem[]): Promise<Order>;
    findById(id: string): Promise<(Order & {
        items?: OrderItem[];
    }) | null>;
    findByUser(userId: string): Promise<Order[]>;
    findByRestaurantId(restaurantId: string): Promise<Order[]>;
    findByStatus(status: OrderStatus): Promise<Order[]>;
    findByDriverIdAndStatus(driverId: string, status: OrderStatus): Promise<Order[]>;
    save(order: Order): Promise<Order>;
}
