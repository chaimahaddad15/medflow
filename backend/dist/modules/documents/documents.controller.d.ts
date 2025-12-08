import { DocumentsService } from './documents.service';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
export declare class DocumentsController {
    private readonly documentsService;
    constructor(documentsService: DocumentsService);
    create(createDocumentDto: CreateDocumentDto): Promise<{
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
        doctor: {
            username: string;
            password: string;
            email: string | null;
            firstName: string | null;
            lastName: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            department: string | null;
            addedBy: string | null;
            tenantId: string | null;
            id: string;
            status: import(".prisma/client").$Enums.UserStatus;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        patientId: string;
        doctorId: string;
        date: Date;
        type: import(".prisma/client").$Enums.DocumentType;
        filePath: string | null;
        fileSize: string | null;
        mimeType: string | null;
        documentId: string;
    }>;
    findAll(search?: string, patientId?: string, type?: string): Promise<({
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
        doctor: {
            username: string;
            password: string;
            email: string | null;
            firstName: string | null;
            lastName: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            department: string | null;
            addedBy: string | null;
            tenantId: string | null;
            id: string;
            status: import(".prisma/client").$Enums.UserStatus;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        patientId: string;
        doctorId: string;
        date: Date;
        type: import(".prisma/client").$Enums.DocumentType;
        filePath: string | null;
        fileSize: string | null;
        mimeType: string | null;
        documentId: string;
    })[]>;
    getStats(): Promise<{
        total: number;
        byType: (import(".prisma/client").Prisma.PickEnumerable<import(".prisma/client").Prisma.DocumentGroupByOutputType, "type"[]> & {
            _count: number;
        })[];
    }>;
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
        doctor: {
            username: string;
            password: string;
            email: string | null;
            firstName: string | null;
            lastName: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            department: string | null;
            addedBy: string | null;
            tenantId: string | null;
            id: string;
            status: import(".prisma/client").$Enums.UserStatus;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        patientId: string;
        doctorId: string;
        date: Date;
        type: import(".prisma/client").$Enums.DocumentType;
        filePath: string | null;
        fileSize: string | null;
        mimeType: string | null;
        documentId: string;
    }>;
    update(id: string, updateDocumentDto: UpdateDocumentDto): Promise<{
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
        doctor: {
            username: string;
            password: string;
            email: string | null;
            firstName: string | null;
            lastName: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            department: string | null;
            addedBy: string | null;
            tenantId: string | null;
            id: string;
            status: import(".prisma/client").$Enums.UserStatus;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        patientId: string;
        doctorId: string;
        date: Date;
        type: import(".prisma/client").$Enums.DocumentType;
        filePath: string | null;
        fileSize: string | null;
        mimeType: string | null;
        documentId: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        patientId: string;
        doctorId: string;
        date: Date;
        type: import(".prisma/client").$Enums.DocumentType;
        filePath: string | null;
        fileSize: string | null;
        mimeType: string | null;
        documentId: string;
    }>;
}
