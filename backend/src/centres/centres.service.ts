import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Centre } from './entities/centre.entity';

@Injectable()
export class CentresService {
    constructor(
        @InjectRepository(Centre)
        private centresRepository: Repository<Centre>,
    ) { }

    create(createCentreDto: any) {
        const centre = this.centresRepository.create(createCentreDto);
        return this.centresRepository.save(centre);
    }

    findAll() {
        return this.centresRepository.find();
    }

    findOne(id: string) {
        return this.centresRepository.findOne({ where: { id } });
    }

    async checkCapacity(id: string): Promise<boolean> {
        const centre = await this.findOne(id);
        if (!centre) return false;
        return centre.currentLoad < centre.capacity;
    }

    async incrementLoad(id: string) {
        await this.centresRepository.increment({ id }, 'currentLoad', 1);
    }
}
