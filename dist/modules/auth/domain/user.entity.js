import { InvalidUserDataError, UserNoPasswordError, UserSuspendedError, } from "./user.errors";
import { v7 as uuidv7 } from "uuid";
export class User {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        if (!input.firstName.trim() || !input.lastName.trim()) {
            throw new InvalidUserDataError("firstName and lastName are required");
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
            throw new InvalidUserDataError("a valid email is required");
        }
        const now = new Date();
        return new User({
            id: uuidv7(),
            firstName: input.firstName,
            lastName: input.lastName,
            email: input.email.toLowerCase(),
            ...(input.passwordHash && {
                passwordHash: input.passwordHash,
                hasPassword: input.hasPassword,
            }),
            ...(input.locationId && {
                primaryLocationId: input.locationId,
            }),
            status: input.status ?? "ACTIVE",
            lastLoginAt: null,
            createdAt: now,
            updatedAt: now,
        });
    }
    static reconstitute(props) {
        return new User(props);
    }
    assertCanLogIn() {
        if (this.props.status === "SUSPENDED" ||
            this.props.status === "DEACTIVATED") {
            throw new UserSuspendedError();
        }
    }
    recordLogin(now) {
        this.props.lastLoginAt = now;
        this.props.updatedAt = now;
    }
    noPassword() {
        if (!this.props.passwordHash || !this.props.hasPassword) {
            throw new UserNoPasswordError();
        }
    }
    get id() {
        return this.props.id;
    }
    get email() {
        return this.props.email;
    }
    get passwordHash() {
        return this.props.passwordHash;
    }
    get status() {
        return this.props.status;
    }
    get firstName() {
        return this.props.firstName;
    }
    get hasPassword() {
        return this.props.hasPassword;
    }
    get lastName() {
        return this.props.lastName;
    }
    get primaryLocation() {
        return this.props.primaryLocation;
    }
    toProps() {
        return this.props;
    }
    toPublicProps() {
        const { passwordHash, ...publicProps } = this.props;
        return publicProps;
    }
}
//# sourceMappingURL=user.entity.js.map