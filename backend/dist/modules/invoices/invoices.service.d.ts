import { PrismaService } from '../../prisma/prisma.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
export declare class InvoicesService {
    private prisma;
    constructor(prisma: PrismaService);
    private generateInvoiceId;
    create(createInvoiceDto: CreateInvoiceDto): Promise<{
        patient: {
            email: string | null;
            firstName: string;
            lastName: string;
            id: string;
            status: import(".prisma/client").$Enums.PatientStatus;
            createdAt: Date;
            updatedAt: Date;
            phone: string | null;
            dateOfBirth: Date | null;
            gender: import(".prisma/client").$Enums.Gender | null;
            address: string | null;
            condition: string | null;
            createdById: string;
            patientId: string;
            lastVisit: Date | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        date: Date;
        amount: import("@prisma/client/runtime/library").Decimal;
        dueDate: Date | null;
        description: string | null;
        paymentMethod: string | null;
        invoiceId: string;
    }>;
    findAll(status?: string, patientId?: string): Promise<({
        patient: {
            email: string | null;
            firstName: string;
            lastName: string;
            id: string;
            status: import(".prisma/client").$Enums.PatientStatus;
            createdAt: Date;
            updatedAt: Date;
            phone: string | null;
            dateOfBirth: Date | null;
            gender: import(".prisma/client").$Enums.Gender | null;
            address: string | null;
            condition: string | null;
            createdById: string;
            patientId: string;
            lastVisit: Date | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        date: Date;
        amount: import("@prisma/client/runtime/library").Decimal;
        dueDate: Date | null;
        description: string | null;
        paymentMethod: string | null;
        invoiceId: string;
    })[]>;
    findOne(id: string): Promise<{
        patient: {
            email: string | null;
            firstName: string;
            lastName: string;
            id: string;
            status: import(".prisma/client").$Enums.PatientStatus;
            createdAt: Date;
            updatedAt: Date;
            phone: string | null;
            dateOfBirth: Date | null;
            gender: import(".prisma/client").$Enums.Gender | null;
            address: string | null;
            condition: string | null;
            createdById: string;
            patientId: string;
            lastVisit: Date | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        date: Date;
        amount: import("@prisma/client/runtime/library").Decimal;
        dueDate: Date | null;
        description: string | null;
        paymentMethod: string | null;
        invoiceId: string;
    }>;
    update(id: string, updateInvoiceDto: UpdateInvoiceDto): Promise<{
        patient: {
            email: string | null;
            firstName: string;
            lastName: string;
            id: string;
            status: import(".prisma/client").$Enums.PatientStatus;
            createdAt: Date;
            updatedAt: Date;
            phone: string | null;
            dateOfBirth: Date | null;
            gender: import(".prisma/client").$Enums.Gender | null;
            address: string | null;
            condition: string | null;
            createdById: string;
            patientId: string;
            lastVisit: Date | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        date: Date;
        amount: import("@prisma/client/runtime/library").Decimal;
        dueDate: Date | null;
        description: string | null;
        paymentMethod: string | null;
        invoiceId: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.InvoiceStatus;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        date: Date;
        amount: import("@prisma/client/runtime/library").Decimal;
        dueDate: Date | null;
        description: string | null;
        paymentMethod: string | null;
        invoiceId: string;
    }>;
    getStats(): Promise<{
        total: number;
        paid: number;
        pending: number;
        overdue: number;
        totalRevenue: number | import("@prisma/client/runtime/library").Decimal;
        pendingAmount: number | import("@prisma/client/runtime/library").Decimal;
    }>;
}
