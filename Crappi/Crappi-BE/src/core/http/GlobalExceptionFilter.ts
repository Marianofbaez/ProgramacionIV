import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus, HttpException } from "@nestjs/common";
import { Response } from "express";
import { DomainError } from "../errors/DomainError";
import { ValidationError } from "../errors/ValidationError";
import { NotFoundError } from "../errors/NotFoundError";
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const res = ctx.getResponse<Response>();
        if (exception instanceof NotFoundError) {
            return res.status(HttpStatus.NOT_FOUND).json({ error: exception.message, code: exception["code"], meta: exception.meta });
        }
        if (exception instanceof ValidationError) {
            return res.status(HttpStatus.UNPROCESSABLE_ENTITY).json({ error: exception.message, code: exception["code"], meta: exception.meta });
        }
        if (exception instanceof DomainError) {
            return res.status(HttpStatus.BAD_REQUEST).json({ error: exception.message, code: exception["code"], meta: exception.meta });
        }
        if (exception instanceof HttpException) {
            const status = exception.getStatus();
            const response = exception.getResponse();
            const message = typeof response === "string" ? response : (response as any).message || "Error";
            if (status !== HttpStatus.NOT_FOUND) {
                console.error("HTTP Exception:", exception);
            }
            return res.status(status).json(typeof response === "object" ? response : { error: message, statusCode: status });
        }
        console.error("Unhandled exception:", exception);
        return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ error: "Internal server error" });
    }
}
