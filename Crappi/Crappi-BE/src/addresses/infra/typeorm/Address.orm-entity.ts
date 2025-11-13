import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity("addresses")
export class AddressOrm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column()
    userId!: string;
    @Column()
    label!: string;
    @Column()
    street!: string;
    @Column()
    city!: string;
    @Column({ type: "float", nullable: true })
    lat?: number;
    @Column({ type: "float", nullable: true })
    lng?: number;
    @Column({ default: false })
    isDefault!: boolean;
}
