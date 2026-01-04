import { Controller, Get, Post, Body, Patch, Param, UseGuards, Request, NotFoundException } from '@nestjs/common';
import { CandidatesService } from './candidates.service';
import { CreateCandidatureDto } from './dto/create-candidature.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/enums/user-role.enum';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { CandidatureStatus } from './enums/candidature-status.enum';

@ApiTags('candidates')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('candidates')
export class CandidatesController {
    constructor(private readonly candidatesService: CandidatesService) { }

    @Post()
    @Roles(UserRole.CANDIDATE)
    @ApiOperation({ summary: 'Create candidature (Candidate only)' })
    create(@Request() req, @Body() createCandidatureDto: CreateCandidatureDto) {
        return this.candidatesService.create(req.user.userId, createCandidatureDto);
    }

    @Get('me')
    @Roles(UserRole.CANDIDATE)
    @ApiOperation({ summary: 'Get current user candidature' })
    async findMyCandidature(@Request() req) {
        const candidature = await this.candidatesService.findByUser(req.user.userId);
        if (!candidature) throw new NotFoundException('No candidature found');
        return candidature;
    }

    @Get(':id')
    @Roles(UserRole.ADMIN, UserRole.AGENT)
    @ApiOperation({ summary: 'Get candidature by ID (Admin/Agent)' })
    findOne(@Param('id') id: string) {
        return this.candidatesService.findOne(id);
    }

    @Patch(':id/validate')
    @Roles(UserRole.AGENT, UserRole.ADMIN)
    @ApiOperation({ summary: 'Validate candidature' })
    validate(@Request() req, @Param('id') id: string) {
        return this.candidatesService.updateStatus(id, CandidatureStatus.VALIDATED, req.user.userId);
    }

    @Patch(':id/reject')
    @Roles(UserRole.AGENT, UserRole.ADMIN)
    @ApiOperation({ summary: 'Reject candidature' })
    reject(@Request() req, @Param('id') id: string, @Body('reason') reason: string) {
        return this.candidatesService.updateStatus(id, CandidatureStatus.REJECTED, req.user.userId, reason);
    }
}
