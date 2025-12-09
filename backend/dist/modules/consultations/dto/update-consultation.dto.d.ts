import { ConsultationStatus } from './create-consultation.dto';
export declare class UpdateConsultationDto {
    chiefComplaint?: string;
    vitals?: string;
    subjective?: string;
    objective?: string;
    assessment?: string;
    plan?: string;
    status?: ConsultationStatus;
}
