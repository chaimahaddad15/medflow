import { IsString, IsEnum, IsOptional } from 'class-validator';

export enum DocumentType {
  LAB_REPORT = 'LAB_REPORT',
  PRESCRIPTION = 'PRESCRIPTION',
  IMAGING = 'IMAGING',
  REPORT = 'REPORT',
  CERTIFICATE = 'CERTIFICATE',
  OTHER = 'OTHER',
}

export class CreateDocumentDto {
  @IsString()
  name: string;

  @IsEnum(DocumentType)
  type: DocumentType;

  @IsString()
  patientId: string;

  @IsString()
  doctorId: string;

  @IsString()
  @IsOptional()
  filePath?: string;

  @IsString()
  @IsOptional()
  fileSize?: string;

  @IsString()
  @IsOptional()
  mimeType?: string;
}
