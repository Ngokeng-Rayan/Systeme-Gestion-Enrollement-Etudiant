import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { CentresService } from './centres.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/enums/user-role.enum';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('centres')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('centres')
export class CentresController {
    constructor(private readonly centresService: CentresService) { }

    @Post()
    @Roles(UserRole.ADMIN)
    @ApiOperation({ summary: 'Create a new exam center (Admin)' })
    create(@Body() createCentreDto: any) {
        return this.centresService.create(createCentreDto);
    }

    @Get()
    @ApiOperation({ summary: 'List all exam centers' })
    findAll() {
        return this.centresService.findAll();
    }

    @Get(':id/capacity')
    @ApiOperation({ summary: 'Check center capacity' })
    checkCapacity(@Param('id') id: string) {
        return this.centresService.checkCapacity(id);
    }
}
