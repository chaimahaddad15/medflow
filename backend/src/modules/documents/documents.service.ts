import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';

@Injectable()
export class DocumentsService {
  constructor(private prisma: PrismaService) {}

  private generateDocumentId(): string {
    const num = Math.floor(Math.random() * 999) + 1;
    return `DOC-${num.toString().padStart(3, '0')}`;
  }

  async create(createDocumentDto: CreateDocumentDto) {
    const documentId = this.generateDocumentId();
    return this.prisma.document.create({
      data: {
        documentId,
        ...createDocumentDto,
      },
      include: {
        patient: true,
        doctor: true,
      },
    });
  }

  async findAll(search?: string, patientId?: string, type?: string) {
    const where: any = {};
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { documentId: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (patientId) where.patientId = patientId;
    if (type) where.type = type;

    return this.prisma.document.findMany({
      where,
      include: {
        patient: true,
        doctor: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  async findOne(id: string) {
    const document = await this.prisma.document.findUnique({
      where: { id },
      include: {
        patient: true,
        doctor: true,
      },
    });
    if (!document) {
      throw new NotFoundException(`Document with ID ${id} not found`);
    }
    return document;
  }

  async update(id: string, updateDocumentDto: UpdateDocumentDto) {
    const document = await this.prisma.document.findUnique({ where: { id } });
    if (!document) {
      throw new NotFoundException(`Document with ID ${id} not found`);
    }
    return this.prisma.document.update({
      where: { id },
      data: updateDocumentDto,
      include: {
        patient: true,
        doctor: true,
      },
    });
  }

  async remove(id: string) {
    const document = await this.prisma.document.findUnique({ where: { id } });
    if (!document) {
      throw new NotFoundException(`Document with ID ${id} not found`);
    }
    return this.prisma.document.delete({ where: { id } });
  }

  async getStats() {
    const total = await this.prisma.document.count();
    const byType = await this.prisma.document.groupBy({
      by: ['type'],
      _count: true,
    });
    return { total, byType };
  }
}
