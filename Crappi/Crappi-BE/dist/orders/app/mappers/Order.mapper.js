"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toOrderDto = toOrderDto;
const order_dto_1 = require("../dtos/order.dto");
const order_item_dto_1 = require("../dtos/order-item.dto");
function toOrderDto(o, items) {
    const dto = new order_dto_1.OrderDto();
    dto.id = o.id;
    dto.userId = o.userId;
    dto.restaurantId = o.restaurantId;
    dto.items = items.map(i => {
        const it = new order_item_dto_1.OrderItemDto();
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
//# sourceMappingURL=Order.mapper.js.map