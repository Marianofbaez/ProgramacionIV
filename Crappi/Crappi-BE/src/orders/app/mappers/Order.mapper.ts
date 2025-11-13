import { Order, OrderItem } from "../../domain/entities/Order";
import { OrderDto } from "../dtos/order.dto";
import { OrderItemDto } from "../dtos/order-item.dto";
export function toOrderDto(o: Order, items: OrderItem[]): OrderDto {
    const dto = new OrderDto();
    dto.id = o.id;
    dto.userId = o.userId;
    dto.restaurantId = o.restaurantId;
    dto.items = items.map(i => {
        const it = new OrderItemDto();
        it.id = i.id;
        it.menuItemId = i.menuItemId;
        it.name = i.nameSnapshot;
        it.unitPrice = i.unitPriceSnapshot;
        it.quantity = i.quantity;
        return it;
    });
    dto.total = o.total;
    dto.status = o.status;
    dto.createdAt = o.createdAt;
    return dto;
}
