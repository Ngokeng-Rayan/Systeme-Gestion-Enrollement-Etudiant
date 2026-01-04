import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    action: string; // e.g., 'LOGIN', 'CREATE_CANDIDATURE', 'VALIDATE_DOC'

    @Column({ nullable: true })
    userId: string;

    @Column({ nullable: true })
    resource: string; // e.g., 'Candidature'

    @Column({ nullable: true })
    resourceId: string; // e.g., UUID of candidature

    @Column({ type: 'jsonb', nullable: true })
    details: any;

    @Column()
    ipAddress: string;

    @CreateDateColumn()
    createdAt: Date;
}
