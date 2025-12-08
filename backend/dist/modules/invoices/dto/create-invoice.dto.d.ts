export declare enum InvoiceStatus {
    PENDING = "PENDING",
    PAID = "PAID",
    OVERDUE = "OVERDUE",
    CANCELLED = "CANCELLED"
}
export declare class CreateInvoiceDto {
    patientId: string;
    amount: number;
    dueDate?: string;
    description?: string;
}
