import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity("driver_profiles")
export class DriverProfileOrm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column()
    userId!: string;
    @Column({ default: false })
    isAvailable!: boolean;
    @CreateDateColumn()
    createdAt!: Date;
}
