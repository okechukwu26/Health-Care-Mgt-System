import { v7 as uuidv7 } from "uuid";
export class DepartmentEntity {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        return new DepartmentEntity({
            id: uuidv7(),
            name: input.name,
            code: input.code,
            ...(input.description && {
                description: input.description,
            }),
            isActive: input.isActive,
            tenantId: input.tenantId,
            locationId: input.locationId,
            tenant: null,
            location: null,
            deleteAt: null,
        });
    }
    static reconstitute(props) {
        return new DepartmentEntity(props);
    }
    deleteDepartment() {
        this.props.isActive = false;
        this.props.deleteAt = new Date();
    }
    activate() {
        this.props.isActive = true;
        this.props.deleteAt = null;
    }
    get id() {
        return this.props.id;
    }
    get name() {
        return this.props.name;
    }
    get code() {
        return this.props.code;
    }
    get description() {
        return this.props.description;
    }
    get isActive() {
        return this.props.isActive;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get locationId() {
        return this.props.locationId;
    }
    get deletedAt() {
        return this.props.deleteAt;
    }
    get tenant() {
        return this.props.tenant;
    }
    get location() {
        return this.props.location;
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=department.entity.js.map