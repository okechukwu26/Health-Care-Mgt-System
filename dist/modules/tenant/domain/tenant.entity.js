import { InvalidTenantDataError } from "./tenant.errors";
import { v7 as uuidv7 } from "uuid";
const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export class Tenant {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        if (!input.name.trim()) {
            throw new InvalidTenantDataError("name is required");
        }
        if (!SLUG_PATTERN.test(input.slug)) {
            throw new InvalidTenantDataError('slug must be lowercase, alphanumeric, hyphen-separated (e.g. "st-marys-clinic")');
        }
        const now = new Date();
        return new Tenant({
            id: uuidv7(),
            name: input.name,
            slug: input.slug,
            status: "PENDING",
            defaultCurrency: "USD",
            defaultTimezone: "UTC",
            defaultLocale: "en",
            createdAt: now,
            updatedAt: now,
            legalName: "",
            logoUrl: "",
            currentSubscription: null,
            currentSubscriptionId: null,
        });
    }
    static reconstitute(props) {
        return new Tenant(props);
    }
    // Called once onboarding (first admin user, initial subscription) completes.
    activate() {
        this.props.status = "ACTIVE";
        this.props.updatedAt = new Date();
    }
    updateSub(currentSubscriptionId) {
        this.props.currentSubscriptionId = currentSubscriptionId;
    }
    suspend() {
        this.props.status = "SUSPENDED";
        this.props.updatedAt = new Date();
    }
    get id() {
        return this.props.id;
    }
    get slug() {
        return this.props.slug;
    }
    get status() {
        return this.props.status;
    }
    get name() {
        return this.props.name;
    }
    get legalName() {
        return this.props.legalName;
    }
    get logoUrl() {
        return this.props.logoUrl;
    }
    get currentSubscription() {
        return this.props.currentSubscription;
    }
    toProps() {
        return this.props;
    }
    updateProfile(input) {
        Object.assign(this.props, input);
        this.props.updatedAt = new Date();
    }
}
//# sourceMappingURL=tenant.entity.js.map