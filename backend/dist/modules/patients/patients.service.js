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
exports.PatientsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const users_service_1 = require("../users/users.service");
const create_user_dto_1 = require("../users/dto/create-user.dto");
let PatientsService = class PatientsService {
    constructor(prisma, usersService) {
        this.prisma = prisma;
        this.usersService = usersService;
    }
    generatePatientId() {
        const num = Math.floor(Math.random() * 999) + 1;
        return `P-${num.toString().padStart(3, '0')}`;
    }
    async create(createPatientDto, createdById) {
        const patientId = this.generatePatientId();
        const patient = await this.prisma.patient.create({
            data: {
                patientId,
                ...createPatientDto,
                dateOfBirth: createPatientDto.dateOfBirth
                    ? new Date(createPatientDto.dateOfBirth)
                    : null,
                createdById: createdById || createPatientDto.createdById || '',
            },
        });
        if (createPatientDto.email) {
            try {
                const username = createPatientDto.email.split('@')[0];
                const existingUser = await this.prisma.user.findUnique({
                    where: { email: createPatientDto.email },
                });
                if (!existingUser) {
                    await this.usersService.create({
                        username: username,
                        email: createPatientDto.email,
                        firstName: createPatientDto.firstName,
                        lastName: createPatientDto.lastName,
                        role: create_user_dto_1.UserRole.PATIENT,
                        addedBy: createdById || undefined,
                    }, true);
                }
            }
            catch (error) {
                console.error('Error creating user account for patient:', error);
            }
        }
        return patient;
    }
    async findAll(search) {
        const where = search
            ? {
                OR: [
                    { firstName: { contains: search, mode: 'insensitive' } },
                    { lastName: { contains: search, mode: 'insensitive' } },
                    { patientId: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } },
                ],
            }
            : {};
        return this.prisma.patient.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const patient = await this.prisma.patient.findUnique({
            where: { id },
            include: {
                appointments: true,
                consultations: true,
                documents: true,
                invoices: true,
            },
        });
        if (!patient) {
            throw new common_1.NotFoundException(`Patient with ID ${id} not found`);
        }
        return patient;
    }
    async update(id, updatePatientDto) {
        const patient = await this.prisma.patient.findUnique({ where: { id } });
        if (!patient) {
            throw new common_1.NotFoundException(`Patient with ID ${id} not found`);
        }
        return this.prisma.patient.update({
            where: { id },
            data: {
                ...updatePatientDto,
                dateOfBirth: updatePatientDto.dateOfBirth ? new Date(updatePatientDto.dateOfBirth) : undefined,
            },
        });
    }
    async remove(id) {
        const patient = await this.prisma.patient.findUnique({ where: { id } });
        if (!patient) {
            throw new common_1.NotFoundException(`Patient with ID ${id} not found`);
        }
        return this.prisma.patient.delete({ where: { id } });
    }
    async getStats() {
        const total = await this.prisma.patient.count();
        const active = await this.prisma.patient.count({ where: { status: 'ACTIVE' } });
        const inactive = await this.prisma.patient.count({ where: { status: 'INACTIVE' } });
        return { total, active, inactive };
    }
};
exports.PatientsService = PatientsService;
exports.PatientsService = PatientsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        users_service_1.UsersService])
], PatientsService);
//# sourceMappingURL=patients.service.js.map