import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { CandidatureStatus } from '../enums/candidature-status.enum';

@Entity('candidatures')
export class Candidature {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    nud: string; // Numéro Unique de Dossier

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column({ type: 'date' })
    birthDate: Date;

    @Column()
    placeOfBirth: string;

    @Column()
    sex: string;

    @Column()
    nationality: string;

    @Column()
    cniNumber: string;

    @Column()
    phone: string;

    @Column()
    address: string;

    @Column()
    region: string;

    @Column()
    department: string;

    @Column({ nullable: true })
    centerId: string; // ID of the exam center

    @Column({ type: 'enum', enum: CandidatureStatus, default: CandidatureStatus.PENDING })
    status: CandidatureStatus;

    @Column({ nullable: true })
    paymentReceiptUrl: string;

    @Column({ nullable: true })
    cniUrl: string;

    @Column({ nullable: true })
    diplomaUrl: string;

    @Column({ nullable: true })
    photoUrl: string;

    @Column({ nullable: true })
    generatedPdfUrl: string;

    @Column({ nullable: true })
    qrCodeUrl: string;

    @Column({ nullable: true })
    rejectionReason: string;

    @OneToOne(() => User, (user) => user.id)
    @JoinColumn()
    user: User;

    @Column()
    userId: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
