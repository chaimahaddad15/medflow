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
exports.StatsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let StatsService = class StatsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getDashboardStats(tenantId) {
        const whereClause = tenantId ? { tenantId } : {};
        const totalDoctors = await this.prisma.user.count({
            where: { ...whereClause, role: 'DOCTOR' },
        });
        const totalReceptionists = await this.prisma.user.count({
            where: { ...whereClause, role: 'RECEPTIONIST' },
        });
        const totalAdmins = await this.prisma.user.count({
            where: { ...whereClause, role: 'ADMIN' },
        });
        const totalSuperAdmins = await this.prisma.user.count({
            where: { ...whereClause, role: 'SUPERADMIN' },
        });
        const totalPatients = await this.prisma.patient.count();
        const activePatients = await this.prisma.patient.count({
            where: { status: 'ACTIVE' },
        });
        const totalAppointments = await this.prisma.appointment.count();
        const pendingAppointments = await this.prisma.appointment.count({
            where: { status: 'PENDING' },
        });
        const confirmedAppointments = await this.prisma.appointment.count({
            where: { status: 'CONFIRMED' },
        });
        const monthlyPatients = await this.getMonthlyPatients(6);
        return {
            users: {
                totalDoctors,
                totalReceptionists,
                totalAdmins,
                totalSuperAdmins,
            },
            patients: {
                total: totalPatients,
                active: activePatients,
            },
            appointments: {
                total: totalAppointments,
                pending: pendingAppointments,
                confirmed: confirmedAppointments,
            },
            monthlyPatients,
        };
    }
    async getMonthlyPatients(months) {
        const now = new Date();
        const data = [];
        for (let i = months - 1; i >= 0; i--) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const startDate = new Date(date.getFullYear(), date.getMonth(), 1);
            const endDate = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59);
            const count = await this.prisma.patient.count({
                where: {
                    createdAt: {
                        gte: startDate,
                        lte: endDate,
                    },
                },
            });
            const monthNames = [
                'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
            ];
            data.push({
                month: monthNames[date.getMonth()],
                count,
            });
        }
        return data;
    }
};
exports.StatsService = StatsService;
exports.StatsService = StatsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StatsService);
//# sourceMappingURL=stats.service.js.map