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
exports.AppointmentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let AppointmentsService = class AppointmentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createAppointmentDto) {
        return this.prisma.appointment.create({
            data: {
                ...createAppointmentDto,
                date: new Date(createAppointmentDto.date),
            },
            include: {
                patient: true,
                doctor: true,
            },
        });
    }
    async findAll(date, doctorId, patientId) {
        const where = {};
        if (date) {
            const startDate = new Date(date);
            startDate.setHours(0, 0, 0, 0);
            const endDate = new Date(date);
            endDate.setHours(23, 59, 59, 999);
            where.date = { gte: startDate, lte: endDate };
        }
        if (doctorId)
            where.doctorId = doctorId;
        if (patientId)
            where.patientId = patientId;
        return this.prisma.appointment.findMany({
            where,
            include: {
                patient: true,
                doctor: true,
            },
            orderBy: [{ date: 'asc' }, { time: 'asc' }],
        });
    }
    async findOne(id) {
        const appointment = await this.prisma.appointment.findUnique({
            where: { id },
            include: {
                patient: true,
                doctor: true,
            },
        });
        if (!appointment) {
            throw new common_1.NotFoundException(`Appointment with ID ${id} not found`);
        }
        return appointment;
    }
    async update(id, updateAppointmentDto) {
        const appointment = await this.prisma.appointment.findUnique({ where: { id } });
        if (!appointment) {
            throw new common_1.NotFoundException(`Appointment with ID ${id} not found`);
        }
        return this.prisma.appointment.update({
            where: { id },
            data: {
                ...updateAppointmentDto,
                date: updateAppointmentDto.date ? new Date(updateAppointmentDto.date) : undefined,
            },
            include: {
                patient: true,
                doctor: true,
            },
        });
    }
    async remove(id) {
        const appointment = await this.prisma.appointment.findUnique({ where: { id } });
        if (!appointment) {
            throw new common_1.NotFoundException(`Appointment with ID ${id} not found`);
        }
        return this.prisma.appointment.delete({ where: { id } });
    }
    async getStats() {
        const total = await this.prisma.appointment.count();
        const pending = await this.prisma.appointment.count({ where: { status: 'PENDING' } });
        const confirmed = await this.prisma.appointment.count({ where: { status: 'CONFIRMED' } });
        const videoConsults = await this.prisma.appointment.count({ where: { type: 'VIDEO_CONSULT' } });
        const inPerson = await this.prisma.appointment.count({ where: { type: 'IN_PERSON' } });
        return { total, pending, confirmed, videoConsults, inPerson };
    }
    async getAvailableSlots(doctorId, date) {
        const allSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '11:30 AM', '02:00 PM', '03:00 PM', '03:30 PM', '04:00 PM'];
        const startDate = new Date(date);
        startDate.setHours(0, 0, 0, 0);
        const endDate = new Date(date);
        endDate.setHours(23, 59, 59, 999);
        const bookedAppointments = await this.prisma.appointment.findMany({
            where: {
                doctorId,
                date: { gte: startDate, lte: endDate },
                status: { in: ['PENDING', 'CONFIRMED'] },
            },
            select: { time: true },
        });
        const bookedTimes = bookedAppointments.map(a => a.time);
        return allSlots.filter(slot => !bookedTimes.includes(slot));
    }
};
exports.AppointmentsService = AppointmentsService;
exports.AppointmentsService = AppointmentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AppointmentsService);
//# sourceMappingURL=appointments.service.js.map