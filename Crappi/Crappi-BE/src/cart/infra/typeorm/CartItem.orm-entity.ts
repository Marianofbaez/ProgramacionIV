import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { CartOrm } from "./Cart.orm-entity";
@Entity("cart_items")
export class CartItemOrm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column()
    cartId!: string;
    @Column()
    menuItemId!: string;
    @Column()
    quantity!: number;
    @Column({ type: "float" })
    unitPriceSnapshot!: number;
    @ManyToOne(() => CartOrm, (c) => c.items, { onDelete: "CASCADE" })
    cart!: CartOrm;
}
