import { IsString, IsEnum, IsOptional } from 'class-validator';
import { DocumentType } from './create-document.dto';

export class UpdateDocumentDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsEnum(DocumentType)
  @IsOptional()
  type?: DocumentType;

  @IsString()
  @IsOptional()
  filePath?: string;

  @IsString()
  @IsOptional()
  fileSize?: string;
}
