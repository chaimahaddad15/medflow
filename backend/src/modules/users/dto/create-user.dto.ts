import { 
  IsString, 
  IsNotEmpty, 
  MinLength, 
  IsEmail, 
  IsOptional, 
  IsEnum 
} from 'class-validator';

export enum UserRole {
  ADMIN = 'ADMIN',
  SUPERADMIN = 'SUPERADMIN',
  DOCTOR = 'DOCTOR',
  PATIENT = 'PATIENT',
  RECEPTIONIST = 'RECEPTIONIST',
}

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
<<<<<<< HEAD
  @IsOptional()
  @MinLength(6)
  password?: string;
=======
  @IsNotEmpty()
  @MinLength(6)
  password: string;
>>>>>>> update2

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole;

  // ➕ Nouveaux champs
  @IsString()
  @IsOptional()
  department?: string;

  @IsString()
  @IsOptional()
  addedBy?: string;

  @IsString()
  @IsOptional()
  tenantId?: string;
}
