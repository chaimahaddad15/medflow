import { HttpException, HttpStatus } from '@nestjs/common';

export class BaseException extends HttpException {
  constructor(
    message: string,
    status: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR,
    public readonly errorCode?: string,
  ) {
    super(
      {
        message,
        errorCode,
        timestamp: new Date().toISOString(),
      },
      status,
    );
  }
}

export class ValidationException extends BaseException {
  constructor(message: string, errors?: any) {
    super(message, HttpStatus.BAD_REQUEST, 'VALIDATION_ERROR');
    if (errors) {
      Object.assign(this.getResponse() as object, { errors });
    }
  }
}

export class AuthenticationException extends BaseException {
  constructor(message: string = 'Authentication failed') {
    super(message, HttpStatus.UNAUTHORIZED, 'AUTH_ERROR');
  }
}

export class ForbiddenException extends BaseException {
  constructor(message: string = 'Access denied') {
    super(message, HttpStatus.FORBIDDEN, 'FORBIDDEN_ERROR');
  }
}

export class NotFoundException extends BaseException {
  constructor(message: string = 'Resource not found') {
    super(message, HttpStatus.NOT_FOUND, 'NOT_FOUND_ERROR');
  }
}
