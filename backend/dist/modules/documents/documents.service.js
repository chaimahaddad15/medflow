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
exports.DocumentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let DocumentsService = class DocumentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    generateDocumentId() {
        const num = Math.floor(Math.random() * 999) + 1;
        return `DOC-${num.toString().padStart(3, '0')}`;
    }
    async create(createDocumentDto) {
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
    async findAll(search, patientId, type) {
        const where = {};
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { documentId: { contains: search, mode: 'insensitive' } },
            ];
        }
        if (patientId)
            where.patientId = patientId;
        if (type)
            where.type = type;
        return this.prisma.document.findMany({
            where,
            include: {
                patient: true,
                doctor: true,
            },
            orderBy: { date: 'desc' },
        });
    }
    async findOne(id) {
        const document = await this.prisma.document.findUnique({
            where: { id },
            include: {
                patient: true,
                doctor: true,
            },
        });
        if (!document) {
            throw new common_1.NotFoundException(`Document with ID ${id} not found`);
        }
        return document;
    }
    async update(id, updateDocumentDto) {
        const document = await this.prisma.document.findUnique({ where: { id } });
        if (!document) {
            throw new common_1.NotFoundException(`Document with ID ${id} not found`);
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
    async remove(id) {
        const document = await this.prisma.document.findUnique({ where: { id } });
        if (!document) {
            throw new common_1.NotFoundException(`Document with ID ${id} not found`);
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
};
exports.DocumentsService = DocumentsService;
exports.DocumentsService = DocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DocumentsService);
//# sourceMappingURL=documents.service.js.map