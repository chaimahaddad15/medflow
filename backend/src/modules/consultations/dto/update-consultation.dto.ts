import { IsString, IsOptional, IsEnum } from 'class-validator';
import { ConsultationStatus } from './create-consultation.dto';

export class UpdateConsultationDto {
  @IsString()
  @IsOptional()
  chiefComplaint?: string;

  @IsString()
  @IsOptional()
  vitals?: string;

  @IsString()
  @IsOptional()
  subjective?: string;

  @IsString()
  @IsOptional()
  objective?: string;

  @IsString()
  @IsOptional()
  assessment?: string;

  @IsString()
  @IsOptional()
  plan?: string;

  @IsEnum(ConsultationStatus)
  @IsOptional()
  status?: ConsultationStatus;
}
