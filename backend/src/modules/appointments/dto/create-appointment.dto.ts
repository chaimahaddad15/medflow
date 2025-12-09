import { IsString, IsDateString, IsEnum, IsOptional, IsNumber } from 'class-validator';

export enum AppointmentType {
  IN_PERSON = 'IN_PERSON',
  VIDEO_CONSULT = 'VIDEO_CONSULT',
}

export enum AppointmentStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
  NO_SHOW = 'NO_SHOW',
}

export class CreateAppointmentDto {
  @IsString()
  patientId: string;

  @IsString()
  doctorId: string;

  @IsDateString()
  date: string;

  @IsString()
  time: string;

  @IsEnum(AppointmentType)
  @IsOptional()
  type?: AppointmentType;

  @IsString()
  @IsOptional()
  reason?: string;

  @IsNumber()
  @IsOptional()
  duration?: number;
}
