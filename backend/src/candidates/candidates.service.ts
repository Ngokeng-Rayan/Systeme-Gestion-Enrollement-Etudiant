import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Candidature } from './entities/candidature.entity';
import { CreateCandidatureDto } from './dto/create-candidature.dto';
import { AuditService } from '../audit/audit.service';
import { CandidatureStatus } from '../enums/candidature-status.enum';
import * as QRCode from 'qrcode';
import * as Tesseract from 'tesseract.js';
// import puppeteer from 'puppeteer'; // Will need imports later

@Injectable()
export class CandidatesService {
    constructor(
        @InjectRepository(Candidature)
        private candidatureRepository: Repository<Candidature>,
        private auditService: AuditService,
    ) { }

    async create(userId: string, createCandidatureDto: CreateCandidatureDto) {
        const existing = await this.candidatureRepository.findOne({ where: { userId } });
        if (existing) {
            throw new BadRequestException('Candidature already exists for this user');
        }

        const nud = `NUD-${Date.now()}`; // Simple generation for now

        const candidature = this.candidatureRepository.create({
            ...createCandidatureDto,
            userId,
            nud,
            status: CandidatureStatus.PENDING,
        });

        const saved = await this.candidatureRepository.save(candidature);
        await this.auditService.log('CREATE_CANDIDATURE', userId, '127.0.0.1', 'Candidature', saved.id, { nud });
        return saved;
    }

    async findOne(id: string) {
        const candidature = await this.candidatureRepository.findOne({ where: { id }, relations: ['user'] });
        if (!candidature) {
            throw new NotFoundException('Candidature not found');
        }
        return candidature;
    }

    async findByUser(userId: string) {
        return this.candidatureRepository.findOne({ where: { userId }, relations: ['user'] });
    }

    // Placeholder for OCR
    async processOcr(imagePath: string): Promise<string> {
        const { data: { text } } = await Tesseract.recognize(imagePath, 'eng');
        return text;
    }

    async updateStatus(id: string, status: CandidatureStatus, agentId: string, reason?: string) {
        const candidature = await this.findOne(id);
        candidature.status = status;
        if (reason) candidature.rejectionReason = reason;

        // Generate PDF and QR if Validated
        if (status === CandidatureStatus.VALIDATED) {
            // Logic to generate PDF and QR
            const qrCode = await QRCode.toDataURL(candidature.nud);
            candidature.qrCodeUrl = qrCode; // In real app, save image to disk/cloud and store URL
        }

        const saved = await this.candidatureRepository.save(candidature);
        await this.auditService.log('UPDATE_STATUS', agentId, '127.0.0.1', 'Candidature', id, { status, reason });
        return saved;
    }
}
