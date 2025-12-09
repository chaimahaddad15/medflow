import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  private generateInvoiceId(): string {
    const num = Math.floor(Math.random() * 999) + 1;
    return `INV-${num.toString().padStart(3, '0')}`;
  }

  async create(createInvoiceDto: CreateInvoiceDto) {
    const invoiceId = this.generateInvoiceId();
    return this.prisma.invoice.create({
      data: {
        invoiceId,
        ...createInvoiceDto,
        dueDate: createInvoiceDto.dueDate ? new Date(createInvoiceDto.dueDate) : null,
      },
      include: {
        patient: true,
      },
    });
  }

  async findAll(status?: string, patientId?: string) {
    const where: any = {};
    if (status) where.status = status;
    if (patientId) where.patientId = patientId;

    return this.prisma.invoice.findMany({
      where,
      include: {
        patient: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  async findOne(id: string) {
    const invoice = await this.prisma.invoice.findUnique({
      where: { id },
      include: {
        patient: true,
      },
    });
    if (!invoice) {
      throw new NotFoundException(`Invoice with ID ${id} not found`);
    }
    return invoice;
  }

  async update(id: string, updateInvoiceDto: UpdateInvoiceDto) {
    const invoice = await this.prisma.invoice.findUnique({ where: { id } });
    if (!invoice) {
      throw new NotFoundException(`Invoice with ID ${id} not found`);
    }
    return this.prisma.invoice.update({
      where: { id },
      data: {
        ...updateInvoiceDto,
        dueDate: updateInvoiceDto.dueDate ? new Date(updateInvoiceDto.dueDate) : undefined,
      },
      include: {
        patient: true,
      },
    });
  }

  async remove(id: string) {
    const invoice = await this.prisma.invoice.findUnique({ where: { id } });
    if (!invoice) {
      throw new NotFoundException(`Invoice with ID ${id} not found`);
    }
    return this.prisma.invoice.delete({ where: { id } });
  }

  async getStats() {
    const total = await this.prisma.invoice.count();
    const paid = await this.prisma.invoice.count({ where: { status: 'PAID' } });
    const pending = await this.prisma.invoice.count({ where: { status: 'PENDING' } });
    const overdue = await this.prisma.invoice.count({ where: { status: 'OVERDUE' } });
    
    const totalRevenue = await this.prisma.invoice.aggregate({
      where: { status: 'PAID' },
      _sum: { amount: true },
    });
    
    const pendingAmount = await this.prisma.invoice.aggregate({
      where: { status: 'PENDING' },
      _sum: { amount: true },
    });

    return {
      total,
      paid,
      pending,
      overdue,
      totalRevenue: totalRevenue._sum.amount || 0,
      pendingAmount: pendingAmount._sum.amount || 0,
    };
  }
}
