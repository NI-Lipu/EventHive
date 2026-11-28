export class AppError extends Error {
    constructor(public statusCode: number, message: string, public errors: { field: string, message: string }[] | null = null) {
        super(message);
        this.statusCode = statusCode;
        this.errors = errors;
    }
}