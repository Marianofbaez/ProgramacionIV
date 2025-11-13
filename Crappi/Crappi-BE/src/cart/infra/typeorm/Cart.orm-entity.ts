import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { CartItemOrm } from "./CartItem.orm-entity";
@Entity("carts")
export class CartOrm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column()
    userId!: string;
    @OneToMany(() => CartItemOrm, (ci) => ci.cart)
    items!: CartItemOrm[];
}
