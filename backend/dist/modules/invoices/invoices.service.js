"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoicesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let InvoicesService = class InvoicesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    generateInvoiceId() {
        const num = Math.floor(Math.random() * 999) + 1;
        return `INV-${num.toString().padStart(3, '0')}`;
    }
    async create(createInvoiceDto) {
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
    async findAll(status, patientId) {
        const where = {};
        if (status)
            where.status = status;
        if (patientId)
            where.patientId = patientId;
        return this.prisma.invoice.findMany({
            where,
            include: {
                patient: true,
            },
            orderBy: { date: 'desc' },
        });
    }
    async findOne(id) {
        const invoice = await this.prisma.invoice.findUnique({
            where: { id },
            include: {
                patient: true,
            },
        });
        if (!invoice) {
            throw new common_1.NotFoundException(`Invoice with ID ${id} not found`);
        }
        return invoice;
    }
    async update(id, updateInvoiceDto) {
        const invoice = await this.prisma.invoice.findUnique({ where: { id } });
        if (!invoice) {
            throw new common_1.NotFoundException(`Invoice with ID ${id} not found`);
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
    async remove(id) {
        const invoice = await this.prisma.invoice.findUnique({ where: { id } });
        if (!invoice) {
            throw new common_1.NotFoundException(`Invoice with ID ${id} not found`);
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
};
exports.InvoicesService = InvoicesService;
exports.InvoicesService = InvoicesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], InvoicesService);
//# sourceMappingURL=invoices.service.js.map