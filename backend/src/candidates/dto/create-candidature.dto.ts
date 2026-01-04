import { IsDateString, IsNotEmpty, IsString, IsOptional, IsPhoneNumber, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCandidatureDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    firstName: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    lastName: string;

    @ApiProperty()
    @IsDateString()
    birthDate: Date;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    placeOfBirth: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    sex: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    nationality: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    cniNumber: string;

    @ApiProperty()
    @IsPhoneNumber(null)
    phone: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    address: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    region: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    department: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    centerId?: string;
}
