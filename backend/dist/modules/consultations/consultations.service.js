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
exports.ConsultationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let ConsultationsService = class ConsultationsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createConsultationDto) {
        return this.prisma.consultation.create({
            data: createConsultationDto,
            include: {
                patient: true,
                doctor: true,
                prescriptions: true,
            },
        });
    }
    async findAll(doctorId, patientId, status) {
        const where = {};
        if (doctorId)
            where.doctorId = doctorId;
        if (patientId)
            where.patientId = patientId;
        if (status)
            where.status = status;
        return this.prisma.consultation.findMany({
            where,
            include: {
                patient: true,
                doctor: true,
                prescriptions: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const consultation = await this.prisma.consultation.findUnique({
            where: { id },
            include: {
                patient: true,
                doctor: true,
                prescriptions: true,
            },
        });
        if (!consultation) {
            throw new common_1.NotFoundException(`Consultation with ID ${id} not found`);
        }
        return consultation;
    }
    async update(id, updateConsultationDto) {
        const consultation = await this.prisma.consultation.findUnique({ where: { id } });
        if (!consultation) {
            throw new common_1.NotFoundException(`Consultation with ID ${id} not found`);
        }
        return this.prisma.consultation.update({
            where: { id },
            data: updateConsultationDto,
            include: {
                patient: true,
                doctor: true,
                prescriptions: true,
            },
        });
    }
    async remove(id) {
        const consultation = await this.prisma.consultation.findUnique({ where: { id } });
        if (!consultation) {
            throw new common_1.NotFoundException(`Consultation with ID ${id} not found`);
        }
        return this.prisma.consultation.delete({ where: { id } });
    }
    async addPrescription(consultationId, createPrescriptionDto) {
        const consultation = await this.prisma.consultation.findUnique({ where: { id: consultationId } });
        if (!consultation) {
            throw new common_1.NotFoundException(`Consultation with ID ${consultationId} not found`);
        }
        return this.prisma.prescription.create({
            data: {
                ...createPrescriptionDto,
                consultationId,
            },
        });
    }
    async getWaitingRoom(doctorId) {
        return this.prisma.consultation.findMany({
            where: {
                doctorId,
                status: 'IN_PROGRESS',
            },
            include: {
                patient: true,
            },
            orderBy: { createdAt: 'asc' },
        });
    }
};
exports.ConsultationsService = ConsultationsService;
exports.ConsultationsService = ConsultationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ConsultationsService);
//# sourceMappingURL=consultations.service.js.map