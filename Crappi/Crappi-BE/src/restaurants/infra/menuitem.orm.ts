import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { RestaurantOrm } from "./restaurant.orm";
@Entity("menu_items")
export class MenuItemOrm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column()
    name!: string;
    @Column({ type: "text", nullable: true })
    description?: string;
    @Column({ type: "float" })
    price!: number;
    @Column({ default: true })
    isAvailable!: boolean;
    @ManyToOne(() => RestaurantOrm, (r) => r.menu, { onDelete: "CASCADE" })
    restaurant!: RestaurantOrm;
    @Column()
    restaurantId!: string;
}
