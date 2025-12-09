export declare enum UserRole {
    ADMIN = "ADMIN",
    SUPERADMIN = "SUPERADMIN",
    DOCTOR = "DOCTOR",
    PATIENT = "PATIENT",
    RECEPTIONIST = "RECEPTIONIST"
}
export declare class RegisterDto {
    username: string;
    password: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    role: UserRole;
    addedBy?: string;
    tenantId?: string;
}
