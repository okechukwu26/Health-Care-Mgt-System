export class BaseError extends Error {
    message = "";
    status = "Server Error";
    statusCode = 500;
    constructor(message, status, statusCode) {
        super();
        if (message)
            this.message = message;
        if (status)
            this.status = status;
        if (statusCode)
            this.statusCode = statusCode;
    }
}
//# sourceMappingURL=BaseError.js.map