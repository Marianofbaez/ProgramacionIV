import { RestaurantTypeOrmRepository } from "./RestaurantTypeOrmRepository";
import { Repository, ILike } from "typeorm";
import { RestaurantOrm } from "../restaurant.orm";
import { MenuItemOrm } from "../menuitem.orm";
import { Restaurant } from "../../domain/entities/Restaurant";
describe("RestaurantTypeOrmRepository", () => {
    let repository: RestaurantTypeOrmRepository;
    let mockRestRepo: jest.Mocked<Repository<RestaurantOrm>>;
    let mockMenuRepo: jest.Mocked<Repository<MenuItemOrm>>;
    beforeEach(() => {
        mockRestRepo = {
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
        } as any;
        mockMenuRepo = {
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        } as any;
        repository = new RestaurantTypeOrmRepository(mockRestRepo, mockMenuRepo);
    });
    describe("search", () => {
        it("debe retornar todos los restaurantes cuando no hay query", async () => {
            const mockRestaurants = [
                { id: "1", name: "Pizza Place", categories: ["italian"], ratingAvg: 4.5, isOpen: true },
                { id: "2", name: "Burger Joint", categories: ["fast-food"], ratingAvg: 4.2, isOpen: true },
            ];
            mockRestRepo.find.mockResolvedValue(mockRestaurants as RestaurantOrm[]);
            const result = await repository.search();
            expect(result).toHaveLength(2);
            expect(result[0].name).toBe("Pizza Place");
            expect(result[1].name).toBe("Burger Joint");
            expect(mockRestRepo.find).toHaveBeenCalledWith();
        });
        it("debe buscar restaurantes por nombre usando ILIKE cuando hay query", async () => {
            const searchQuery = "burger";
            const mockRestaurants = [
                { id: "2", name: "Burger Joint", categories: ["fast-food"], ratingAvg: 4.2, isOpen: true },
            ];
            mockRestRepo.find.mockResolvedValue(mockRestaurants as RestaurantOrm[]);
            const result = await repository.search(searchQuery);
            expect(result).toHaveLength(1);
            expect(result[0].name).toBe("Burger Joint");
            expect(mockRestRepo.find).toHaveBeenCalledWith({
                where: { name: ILike(`%${searchQuery}%`) }
            });
        });
        it("debe retornar array vac\u00EDo cuando no hay coincidencias", async () => {
            const searchQuery = "nonexistent";
            mockRestRepo.find.mockResolvedValue([]);
            const result = await repository.search(searchQuery);
            expect(result).toHaveLength(0);
            expect(result).toEqual([]);
        });
    });
    describe("findByOwnerId", () => {
        it("debe retornar el restaurante cuando existe", async () => {
            const ownerId = "owner-123";
            const mockRestaurant = {
                id: "rest-1",
                name: "My Restaurant",
                categories: ["italian"],
                ratingAvg: 4.5,
                isOpen: true,
                ownerId
            };
            mockRestRepo.findOne.mockResolvedValue(mockRestaurant as RestaurantOrm);
            const result = await repository.findByOwnerId(ownerId);
            expect(result).toBeDefined();
            expect(result?.name).toBe("My Restaurant");
            expect(result?.ownerId).toBe(ownerId);
            expect(mockRestRepo.findOne).toHaveBeenCalledWith({ where: { ownerId } });
        });
        it("debe retornar null cuando no existe restaurante para el owner", async () => {
            const ownerId = "nonexistent-owner";
            mockRestRepo.findOne.mockResolvedValue(null);
            const result = await repository.findByOwnerId(ownerId);
            expect(result).toBeNull();
        });
    });
    describe("create", () => {
        it("debe crear y guardar un nuevo restaurante", async () => {
            const newRestaurant = new Restaurant("rest-new", "New Restaurant", ["mexican"], 0, true, "owner-123");
            const savedRestaurant = {
                id: "rest-new",
                name: "New Restaurant",
                categories: ["mexican"],
                ratingAvg: 0,
                isOpen: true,
                ownerId: "owner-123"
            };
            mockRestRepo.create.mockReturnValue(savedRestaurant as any);
            mockRestRepo.save.mockResolvedValue(savedRestaurant as RestaurantOrm);
            const result = await repository.create(newRestaurant);
            expect(result).toBeDefined();
            expect(result.name).toBe("New Restaurant");
            expect(result.categories).toContain("mexican");
            expect(mockRestRepo.create).toHaveBeenCalled();
            expect(mockRestRepo.save).toHaveBeenCalled();
        });
    });
    describe("updateRestaurant", () => {
        it("debe actualizar el nombre del restaurante", async () => {
            const restaurantId = "rest-123";
            const patch = { name: "Updated Name" };
            const updatedRestaurant = {
                id: restaurantId,
                name: "Updated Name",
                categories: ["italian"],
                ratingAvg: 4.5,
                isOpen: true,
                ownerId: "owner-1"
            };
            mockRestRepo.update.mockResolvedValue(undefined as any);
            mockRestRepo.findOne.mockResolvedValue(updatedRestaurant as RestaurantOrm);
            const result = await repository.updateRestaurant(restaurantId, patch);
            expect(result).toBeDefined();
            expect(result?.name).toBe("Updated Name");
            expect(mockRestRepo.update).toHaveBeenCalledWith(restaurantId, patch);
            expect(mockRestRepo.findOne).toHaveBeenCalledWith({ where: { id: restaurantId } });
        });
        it("debe retornar null cuando el restaurante no existe despu\u00E9s de actualizar", async () => {
            const restaurantId = "nonexistent";
            const patch = { name: "New Name" };
            mockRestRepo.update.mockResolvedValue(undefined as any);
            mockRestRepo.findOne.mockResolvedValue(null);
            const result = await repository.updateRestaurant(restaurantId, patch);
            expect(result).toBeNull();
        });
    });
    describe("getMenu", () => {
        it("debe retornar solo items disponibles del restaurante", async () => {
            const restaurantId = "rest-123";
            const mockMenuItems = [
                { id: "item-1", name: "Pizza", restaurantId, price: 10, isAvailable: true },
                { id: "item-2", name: "Pasta", restaurantId, price: 12, isAvailable: true },
            ];
            mockMenuRepo.find.mockResolvedValue(mockMenuItems as MenuItemOrm[]);
            const result = await repository.getMenu(restaurantId);
            expect(result).toHaveLength(2);
            expect(result[0].name).toBe("Pizza");
            expect(result[1].name).toBe("Pasta");
            expect(mockMenuRepo.find).toHaveBeenCalledWith({
                where: { restaurantId, isAvailable: true }
            });
        });
        it("debe retornar array vac\u00EDo cuando no hay items disponibles", async () => {
            const restaurantId = "rest-empty";
            mockMenuRepo.find.mockResolvedValue([]);
            const result = await repository.getMenu(restaurantId);
            expect(result).toHaveLength(0);
            expect(result).toEqual([]);
        });
    });
});
