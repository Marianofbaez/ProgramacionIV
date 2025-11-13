import { OrderItemDto } from "./order-item.dto";
export class OrderDto {
    id!: string;
    userId!: string;
    restaurantId!: string;
    items!: OrderItemDto[];
    total!: number;
    status!: string;
    createdAt?: Date;
}
