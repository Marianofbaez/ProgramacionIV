import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { MenuItemOrm } from "./menuitem.orm";
@Entity("restaurants")
export class RestaurantOrm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column()
    name!: string;
    @Column("text", { array: true, default: "{}" })
    categories!: string[];
    @Column({ type: "float", default: 0 })
    ratingAvg!: number;
    @Column({ default: true })
    isOpen!: boolean;
    @Column({ nullable: true })
    ownerId?: string;
    @OneToMany(() => MenuItemOrm, (mi) => mi.restaurant)
    menu!: MenuItemOrm[];
}
