import { IsString, IsNumber, IsOptional, IsDateString, IsEnum } from 'class-validator';
import { InvoiceStatus } from './create-invoice.dto';

export class UpdateInvoiceDto {
  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsEnum(InvoiceStatus)
  @IsOptional()
  status?: InvoiceStatus;

  @IsString()
  @IsOptional()
  paymentMethod?: string;

  @IsDateString()
  @IsOptional()
  dueDate?: string;

  @IsString()
  @IsOptional()
  description?: string;
}
