export class MenuItemDto {
    id!: string;
    name!: string;
    description?: string;
    price!: number;
    isAvailable!: boolean;
    restaurantId!: string;
}
