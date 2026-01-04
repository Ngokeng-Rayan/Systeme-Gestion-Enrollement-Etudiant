import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { UserRole } from '../enums/user-role.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ example: 'test@example.com', description: 'The email of the user' })
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({ example: 'password123', description: 'The password of the user' })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ example: 'John Doe', description: 'The full name of the user' })
    @IsString()
    @IsOptional()
    fullName?: string;

    @ApiProperty({ enum: UserRole, default: UserRole.CANDIDATE, description: 'The role of the user' })
    @IsEnum(UserRole)
    @IsOptional()
    role?: UserRole;
}
