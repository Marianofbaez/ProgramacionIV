import { Controller, Get, Param, Query, Inject } from "@nestjs/common";
import { RESTAURANT_REPOSITORY, RestaurantRepository } from "../domain/repositories/RestaurantRepository.port";
import { toMenuItemDtoList } from "../app/mappers/MenuItem.mapper";
@Controller("restaurants")
export class RestaurantsController {
    constructor(
    @Inject(RESTAURANT_REPOSITORY)
    private repo: RestaurantRepository) { }
    @Get()
    async search(
    @Query("search")
    search?: string) {
        return this.repo.search(search);
    }
    @Get(":id/menu")
    async menu(
    @Param("id")
    id: string) {
        const list = await this.repo.getMenu(id);
        return toMenuItemDtoList(list);
    }
}
