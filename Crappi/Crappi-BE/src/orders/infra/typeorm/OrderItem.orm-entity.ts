import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { OrderOrm } from "./Order.orm-entity";
@Entity("order_items")
export class OrderItemOrm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column()
    orderId!: string;
    @Column()
    menuItemId!: string;
    @Column()
    nameSnapshot!: string;
    @Column({ type: "float" })
    unitPriceSnapshot!: number;
    @Column()
    quantity!: number;
    @ManyToOne(() => OrderOrm, (o) => o.items, { onDelete: "CASCADE" })
    order!: OrderOrm;
}
