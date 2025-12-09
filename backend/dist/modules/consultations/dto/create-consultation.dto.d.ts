export declare enum ConsultationStatus {
    IN_PROGRESS = "IN_PROGRESS",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED"
}
export declare class CreateConsultationDto {
    patientId: string;
    doctorId: string;
    chiefComplaint?: string;
    vitals?: string;
    subjective?: string;
    objective?: string;
    assessment?: string;
    plan?: string;
}
export declare class CreatePrescriptionDto {
    medication: string;
    dosage?: string;
    frequency?: string;
    duration?: string;
    quantity?: string;
    instructions?: string;
}
