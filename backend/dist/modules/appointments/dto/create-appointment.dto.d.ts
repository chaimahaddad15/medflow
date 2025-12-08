export declare enum AppointmentType {
    IN_PERSON = "IN_PERSON",
    VIDEO_CONSULT = "VIDEO_CONSULT"
}
export declare enum AppointmentStatus {
    PENDING = "PENDING",
    CONFIRMED = "CONFIRMED",
    CANCELLED = "CANCELLED",
    COMPLETED = "COMPLETED",
    NO_SHOW = "NO_SHOW"
}
export declare class CreateAppointmentDto {
    patientId: string;
    doctorId: string;
    date: string;
    time: string;
    type?: AppointmentType;
    reason?: string;
    duration?: number;
}
