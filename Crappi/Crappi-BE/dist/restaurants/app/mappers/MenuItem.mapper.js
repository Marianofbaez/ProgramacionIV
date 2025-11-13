"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toMenuItemDtoList = exports.toMenuItemDto = void 0;
const toMenuItemDto = (m) => ({
    id: m.id,
    name: m.name,
    description: m.description,
    price: m.price,
    isAvailable: m.isAvailable,
    restaurantId: m.restaurantId
});
exports.toMenuItemDto = toMenuItemDto;
const toMenuItemDtoList = (list) => list.map(exports.toMenuItemDto);
exports.toMenuItemDtoList = toMenuItemDtoList;
//# sourceMappingURL=MenuItem.mapper.js.map