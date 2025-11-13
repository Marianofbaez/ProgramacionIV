import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { OrderItemOrm } from "./OrderItem.orm-entity";
export type OrderStatus = "PLACED" | "ACCEPTED" | "PREPARING" | "READY_FOR_PICKUP" | "PICKED_UP" | "ON_THE_WAY" | "DELIVERED";
@Entity("orders")
export class OrderOrm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column()
    userId!: string;
    @Column()
    restaurantId!: string;
    @Column({ type: "json" })
    addressSnapshot!: unknown;
    @Column({ type: "varchar", default: "PLACED" })
    status!: OrderStatus;
    @Column({ type: "float" })
    total!: number;
    @Column({ nullable: true })
    driverId?: string;
    @CreateDateColumn()
    createdAt!: Date;
    @OneToMany(() => OrderItemOrm, (oi) => oi.order)
    items!: OrderItemOrm[];
}
