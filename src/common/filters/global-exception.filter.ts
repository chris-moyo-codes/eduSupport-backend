import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let error = 'INTERNAL_SERVER_ERROR';
    let message = 'An unexpected error occurred';
    let details = {};

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse() as Record<
        string,
        unknown
      >;

      // Handle class-validator errors
      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        error =
          typeof exceptionResponse.error === 'string'
            ? exceptionResponse.error
            : 'BAD_REQUEST';
        message =
          typeof exceptionResponse.message === 'string'
            ? exceptionResponse.message
            : 'Validation failed';

        if (Array.isArray(exceptionResponse.message)) {
          details = { validationErrors: exceptionResponse.message };
        } else {
          details = exceptionResponse;
        }
      } else {
        message = String(exceptionResponse);
      }
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    response.status(status).json({
      error,
      message,
      details,
    });
  }
}
