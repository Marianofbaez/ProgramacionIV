import { MenuItem } from "../../domain/entities/MenuItem";
import { MenuItemDto } from "../dtos/menu-item.dto";
export const toMenuItemDto = (m: MenuItem): MenuItemDto => ({
    id: m.id,
    name: m.name,
    description: m.description,
    price: m.price,
    isAvailable: m.isAvailable,
    restaurantId: m.restaurantId
});
export const toMenuItemDtoList = (list: MenuItem[]): MenuItemDto[] => list.map(toMenuItemDto);
