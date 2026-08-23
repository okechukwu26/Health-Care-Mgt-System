import { BaseError } from "./BaseError";
export class BadRequestError extends BaseError {
    constructor(message = "Bad Request Error") {
        super(message, "Bad Request", 400);
    }
}
//# sourceMappingURL=BadRequestError.js.map