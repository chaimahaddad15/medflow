import { InvoiceStatus } from './create-invoice.dto';
export declare class UpdateInvoiceDto {
    amount?: number;
    status?: InvoiceStatus;
    paymentMethod?: string;
    dueDate?: string;
    description?: string;
}
