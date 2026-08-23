export class SessionNotFoundError extends Error {
    constructor(id) {
        super(`Session ${id} not found`);
        this.name = "SessionNotFoundError";
    }
}
export class SessionRevokedError extends Error {
    constructor() {
        super(`This session has been revoked`);
        this.name = "SessionRevokedError";
    }
}
//# sourceMappingURL=session.error.js.map