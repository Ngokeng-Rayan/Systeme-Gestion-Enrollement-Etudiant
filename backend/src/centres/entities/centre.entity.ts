import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('centres')
export class Centre {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    code: string;

    @Column()
    region: string;

    @Column()
    department: string;

    @Column({ type: 'int' })
    capacity: number;

    @Column({ type: 'int', default: 0 })
    currentLoad: number;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
