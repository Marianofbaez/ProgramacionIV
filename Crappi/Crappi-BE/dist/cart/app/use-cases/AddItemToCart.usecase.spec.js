"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const AddItemToCart_usecase_1 = require("./AddItemToCart.usecase");
const Cart_1 = require("../../domain/entities/Cart");
const common_1 = require("@nestjs/common");
describe("AddItemToCartUseCase", () => {
    let useCase;
    let mockCartRepo;
    let mockMenuRepo;
    beforeEach(() => {
        mockCartRepo = {
            findByUserId: jest.fn(),
            createCart: jest.fn(),
            addItem: jest.fn(),
            listItems: jest.fn(),
            updateItem: jest.fn(),
            clearCart: jest.fn(),
        };
        mockMenuRepo = {
            findOne: jest.fn(),
        };
        useCase = new AddItemToCart_usecase_1.AddItemToCartUseCase(mockCartRepo, mockMenuRepo);
    });
    describe("execute", () => {
        it("debe agregar un item al carrito cuando el menu item existe y el carrito existe", async () => {
            const userId = "user-123";
            const menuItemId = "menu-456";
            const quantity = 2;
            const existingCart = new Cart_1.Cart("cart-789", userId);
            const menuItem = { id: menuItemId, name: "Pizza", price: 10.99 };
            const savedItem = new Cart_1.CartItem("item-001", "cart-789", menuItemId, quantity, 10.99);
            mockCartRepo.findByUserId.mockResolvedValue(existingCart);
            mockMenuRepo.findOne.mockResolvedValue(menuItem);
            mockCartRepo.addItem.mockResolvedValue(savedItem);
            const result = await useCase.execute(userId, menuItemId, quantity);
            expect(result).toBeDefined();
            expect(result.menuItemId).toBe(menuItemId);
            expect(result.quantity).toBe(quantity);
            expect(mockCartRepo.findByUserId).toHaveBeenCalledWith(userId);
            expect(mockMenuRepo.findOne).toHaveBeenCalledWith({ where: { id: menuItemId } });
            expect(mockCartRepo.addItem).toHaveBeenCalled();
        });
        it("debe crear un carrito nuevo cuando el usuario no tiene carrito", async () => {
            const userId = "user-123";
            const menuItemId = "menu-456";
            const quantity = 1;
            const newCart = new Cart_1.Cart("cart-new", userId);
            const menuItem = { id: menuItemId, name: "Burger", price: 8.5 };
            const savedItem = new Cart_1.CartItem("item-002", "cart-new", menuItemId, quantity, 8.5);
            mockCartRepo.findByUserId.mockResolvedValue(null);
            mockCartRepo.createCart.mockResolvedValue(newCart);
            mockMenuRepo.findOne.mockResolvedValue(menuItem);
            mockCartRepo.addItem.mockResolvedValue(savedItem);
            const result = await useCase.execute(userId, menuItemId, quantity);
            expect(result).toBeDefined();
            expect(mockCartRepo.createCart).toHaveBeenCalledWith(userId);
            expect(mockCartRepo.addItem).toHaveBeenCalled();
        });
        it("debe lanzar NotFoundException cuando el menu item no existe", async () => {
            const userId = "user-123";
            const menuItemId = "menu-nonexistent";
            const quantity = 1;
            const existingCart = new Cart_1.Cart("cart-789", userId);
            mockCartRepo.findByUserId.mockResolvedValue(existingCart);
            mockMenuRepo.findOne.mockResolvedValue(null);
            await expect(useCase.execute(userId, menuItemId, quantity)).rejects.toThrow(common_1.NotFoundException);
            expect(mockCartRepo.addItem).not.toHaveBeenCalled();
        });
        it("debe usar el precio del menu item como unitPriceSnapshot", async () => {
            const userId = "user-123";
            const menuItemId = "menu-456";
            const quantity = 3;
            const price = 15.75;
            const existingCart = new Cart_1.Cart("cart-789", userId);
            const menuItem = { id: menuItemId, name: "Sushi Roll", price };
            mockCartRepo.findByUserId.mockResolvedValue(existingCart);
            mockMenuRepo.findOne.mockResolvedValue(menuItem);
            mockCartRepo.addItem.mockResolvedValue(new Cart_1.CartItem("item-003", "cart-789", menuItemId, quantity, price));
            const result = await useCase.execute(userId, menuItemId, quantity);
            expect(result.unitPriceSnapshot).toBe(price);
            expect(mockCartRepo.addItem).toHaveBeenCalledWith(expect.objectContaining({
                menuItemId,
                quantity,
                unitPriceSnapshot: price
            }));
        });
    });
});
//# sourceMappingURL=AddItemToCart.usecase.spec.js.map