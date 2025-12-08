import { IsString, IsEmail, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { Gender, PatientStatus } from './create-patient.dto';

export class UpdatePatientDto {
  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsDateString()
  @IsOptional()
  dateOfBirth?: string;

  @IsEnum(Gender)
  @IsOptional()
  gender?: Gender;

  @IsString()
  @IsOptional()
  address?: string;

  @IsString()
  @IsOptional()
  condition?: string;

  @IsEnum(PatientStatus)
  @IsOptional()
  status?: PatientStatus;
}
