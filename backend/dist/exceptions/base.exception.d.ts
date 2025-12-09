import { HttpException, HttpStatus } from '@nestjs/common';
export declare class BaseException extends HttpException {
    readonly errorCode?: string | undefined;
    constructor(message: string, status?: HttpStatus, errorCode?: string | undefined);
}
export declare class ValidationException extends BaseException {
    constructor(message: string, errors?: any);
}
export declare class AuthenticationException extends BaseException {
    constructor(message?: string);
}
export declare class ForbiddenException extends BaseException {
    constructor(message?: string);
}
export declare class NotFoundException extends BaseException {
    constructor(message?: string);
}
