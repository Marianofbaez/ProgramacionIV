import "reflect-metadata";
import { DataSource } from "typeorm";
import { config } from "dotenv";
config();
import { UserOrm } from "../users/infra/typeorm/User.orm-entity";
import { RestaurantOrm } from "../restaurants/infra/restaurant.orm";
import { MenuItemOrm } from "../restaurants/infra/menuitem.orm";
import { AddressOrm } from "../addresses/infra/typeorm/Address.orm-entity";
import { DriverProfileOrm } from "../drivers/infra/typeorm/DriverProfile.orm-entity";
const ds = new DataSource({
    type: "postgres",
    url: process.env.DATABASE_URL,
    entities: [UserOrm, RestaurantOrm, MenuItemOrm, AddressOrm, DriverProfileOrm],
    synchronize: true
});
async function run() {
    await ds.initialize();
    const users = ds.getRepository(UserOrm);
    const restaurants = ds.getRepository(RestaurantOrm);
    const menu = ds.getRepository(MenuItemOrm);
    const addresses = ds.getRepository(AddressOrm);
    const drivers = ds.getRepository(DriverProfileOrm);
    // console.log("Limpiando datos existentes...");
    await ds.query(`TRUNCATE TABLE "menu_items", "restaurants", "addresses", "driver_profiles", "users" RESTART IDENTITY CASCADE`);
    const buyer = await users.save(users.create({
        name: "Buyer One",
        email: "buyer@example.com",
        role: "BUYER"
    }));
    const vendor = await users.save(users.create({
        name: "Vendor Owner",
        email: "vendor@example.com",
        role: "VENDOR"
    }));
    const driver = await users.save(users.create({
        name: "Driver One",
        email: "driver@example.com",
        role: "DRIVER"
    }));
    const r1 = await restaurants.save(restaurants.create({
        name: "Pasta House",
        categories: ["italian"],
        ratingAvg: 4.6,
        isOpen: true,
        ownerId: vendor.id
    }));
    const r2 = await restaurants.save(restaurants.create({
        name: "Burger Land",
        categories: ["fast-food"],
        ratingAvg: 4.2,
        isOpen: true
    }));
    await menu.save(menu.create({
        restaurantId: r1.id,
        name: "Spaghetti Bolognese",
        description: "classic",
        price: 9.9,
        isAvailable: true
    }));
    await menu.save(menu.create({
        restaurantId: r1.id,
        name: "Lasagna",
        description: "cheese",
        price: 11.5,
        isAvailable: true
    }));
    await menu.save(menu.create({
        restaurantId: r2.id,
        name: "Cheeseburger",
        description: "with fries",
        price: 8.2,
        isAvailable: true
    }));
    await addresses.save(addresses.create({
        userId: buyer.id,
        label: "Home",
        street: "Main 123",
        city: "SF",
        isDefault: true
    }));
    await drivers.save(drivers.create({
        userId: driver.id,
        isAvailable: true
    }));
    console.log("Seeds done");
    console.log("Buyer ID:", buyer.id);
    console.log("Vendor ID:", vendor.id);
    console.log("Driver ID:", driver.id);
    await ds.destroy();
}
run().catch(e => { console.error(e); process.exit(1); });
