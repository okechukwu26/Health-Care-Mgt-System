export class InvalidOtpDataError extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidOtpDataError";
    }
}
export class OtpNotFoundError extends Error {
    constructor() {
        super("No active OTP found for this request");
        this.name = "OtpNotFoundError";
    }
}
export class OtpExpiredError extends Error {
    constructor() {
        super("This code has expired — request a new one");
        this.name = "OtpExpiredError";
    }
}
export class OtpMismatchError extends Error {
    constructor() {
        super("Incorrect code");
        this.name = "OtpMismatchError";
    }
}
export class OtpLockedOutError extends Error {
    constructor() {
        super("Too many incorrect attempts — request a new code");
        this.name = "OtpLockedOutError";
    }
}
//# sourceMappingURL=otp.errors.js.map