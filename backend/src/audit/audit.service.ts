import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './entities/audit-log.entity';

@Injectable()
export class AuditService {
    constructor(
        @InjectRepository(AuditLog)
        private auditRepository: Repository<AuditLog>,
    ) { }

    async log(action: string, userId: string, ipAddress: string, resource?: string, resourceId?: string, details?: any) {
        const log = this.auditRepository.create({
            action,
            userId,
            ipAddress,
            resource,
            resourceId,
            details,
        });
        return this.auditRepository.save(log);
    }

    async findAll() {
        return this.auditRepository.find({ order: { createdAt: 'DESC' } });
    }

    async findByUser(userId: string) {
        return this.auditRepository.find({ where: { userId }, order: { createdAt: 'DESC' } });
    }
}
