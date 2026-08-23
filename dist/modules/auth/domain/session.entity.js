export class Session {
    props;
    constructor(props) {
        this.props = props;
    }
    static reconstitute(props) {
        return new Session(props);
    }
    isValid(now) {
        return !this.props.revokedAt && this.props.expiresAt > now;
    }
    matchesTokenHash(hash) {
        return this.props.currentTokenHash === hash;
    }
    get id() {
        return this.props.id;
    }
    get jti() {
        return this.props.jti;
    }
    get userId() {
        return this.props.userId;
    }
    get membershipId() {
        return this.props.membershipId;
    }
    get currentTokenHash() {
        return this.props.currentTokenHash;
    }
    get isActive() {
        return !this.props.revokedAt && this.props.expiresAt > new Date();
    }
    get revokedReason() {
        return this.props.revokedReason;
    }
    toProps() {
        return { ...this.props };
    }
}
//# sourceMappingURL=session.entity.js.map