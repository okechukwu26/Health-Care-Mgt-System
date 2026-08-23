import { InvalidOtpDataError } from "./otp.errors";
import { v7 as uuidv7 } from "uuid";
const DEFAULT_MAX_ATTEMPTS = 5;
const DEFAULT_EXPIRY_MINUTES = 10;
export class Otp {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        if (!input.codeHash) {
            throw new InvalidOtpDataError("codeHash is required");
        }
        const now = new Date();
        return new Otp({
            id: uuidv7(),
            userId: input.userId,
            purpose: input.purpose,
            codeHash: input.codeHash,
            attempts: 0,
            maxAttempts: input.maxAttempts ?? DEFAULT_MAX_ATTEMPTS,
            createdAt: now,
            updatedAt: now,
            expiresAt: new Date(now.getTime() +
                (input.expiryMinutes ?? DEFAULT_EXPIRY_MINUTES) * 60_000),
            consumedAt: null,
            user: null,
        });
    }
    static reconstitute(props) {
        return new Otp(props);
    }
    get id() {
        return this.props.id;
    }
    get userId() {
        return this.props.userId;
    }
    get purpose() {
        return this.props.purpose;
    }
    get codeHash() {
        return this.props.codeHash;
    }
    get attempts() {
        return this.props.attempts;
    }
    get maxAttempts() {
        return this.props.maxAttempts;
    }
    get isExpired() {
        return this.props.expiresAt <= new Date();
    }
    get isConsumed() {
        return this.props.consumedAt !== null;
    }
    get user() {
        return this.props.user;
    }
    get isLockedOut() {
        return this.props.attempts >= this.props.maxAttempts;
    }
    get isActive() {
        return !this.isExpired && !this.isConsumed && !this.isLockedOut;
    }
    recordFailedAttempt() {
        if (this.isConsumed)
            return;
        this.props.attempts += 1;
        this.props.updatedAt = new Date();
    }
    consume() {
        this.props.consumedAt = new Date();
        this.props.updatedAt = new Date();
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=otp.entity.js.map