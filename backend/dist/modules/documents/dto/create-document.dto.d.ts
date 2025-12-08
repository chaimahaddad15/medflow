export declare enum DocumentType {
    LAB_REPORT = "LAB_REPORT",
    PRESCRIPTION = "PRESCRIPTION",
    IMAGING = "IMAGING",
    REPORT = "REPORT",
    CERTIFICATE = "CERTIFICATE",
    OTHER = "OTHER"
}
export declare class CreateDocumentDto {
    name: string;
    type: DocumentType;
    patientId: string;
    doctorId: string;
    filePath?: string;
    fileSize?: string;
    mimeType?: string;
}
