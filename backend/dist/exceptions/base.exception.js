"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundException = exports.ForbiddenException = exports.AuthenticationException = exports.ValidationException = exports.BaseException = void 0;
const common_1 = require("@nestjs/common");
class BaseException extends common_1.HttpException {
    constructor(message, status = common_1.HttpStatus.INTERNAL_SERVER_ERROR, errorCode) {
        super({
            message,
            errorCode,
            timestamp: new Date().toISOString(),
        }, status);
        this.errorCode = errorCode;
    }
}
exports.BaseException = BaseException;
class ValidationException extends BaseException {
    constructor(message, errors) {
        super(message, common_1.HttpStatus.BAD_REQUEST, 'VALIDATION_ERROR');
        if (errors) {
            Object.assign(this.getResponse(), { errors });
        }
    }
}
exports.ValidationException = ValidationException;
class AuthenticationException extends BaseException {
    constructor(message = 'Authentication failed') {
        super(message, common_1.HttpStatus.UNAUTHORIZED, 'AUTH_ERROR');
    }
}
exports.AuthenticationException = AuthenticationException;
class ForbiddenException extends BaseException {
    constructor(message = 'Access denied') {
        super(message, common_1.HttpStatus.FORBIDDEN, 'FORBIDDEN_ERROR');
    }
}
exports.ForbiddenException = ForbiddenException;
class NotFoundException extends BaseException {
    constructor(message = 'Resource not found') {
        super(message, common_1.HttpStatus.NOT_FOUND, 'NOT_FOUND_ERROR');
    }
}
exports.NotFoundException = NotFoundException;
//# sourceMappingURL=base.exception.js.map