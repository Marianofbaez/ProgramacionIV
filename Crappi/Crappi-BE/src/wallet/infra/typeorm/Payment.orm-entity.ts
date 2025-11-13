import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";
export type PaymentStatus = "PENDING" | "AUTHORIZED" | "CAPTURED" | "RELEASED" | "FAILED";
@Entity("payments")
export class PaymentOrm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column()
    orderId!: string;
    @Column({ type: "float" })
    amount!: number;
    @Column({ type: "varchar", length: 20 })
    status!: PaymentStatus;
    @Column()
    provider!: string;
    @Column()
    trace!: string;
    @CreateDateColumn()
    createdAt!: Date;
}
