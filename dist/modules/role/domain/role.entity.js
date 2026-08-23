import { v7 as uuidv7 } from "uuid";
import { RoleNotEditableError } from "./role.errors";
export class Role {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        return new Role({
            id: uuidv7(),
            name: input.name,
            tenantId: input.tenantId,
            code: input.code,
            isSystem: false,
            isEditable: true,
            description: input.description,
            rolePermission: null,
        });
    }
    static reconstitute(props) {
        return new Role(props);
    }
    get id() {
        return this.props.id;
    }
    get code() {
        return this.props.code;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get name() {
        return this.props.name;
    }
    get isSystem() {
        return this.props.isSystem;
    }
    get isEditable() {
        return this.props.isEditable;
    }
    get description() {
        return this.props.description;
    }
    get rolePermission() {
        return this.props.rolePermission;
    }
    assertEditable() {
        if (!this.props.isEditable || this.props.isSystem) {
            throw new RoleNotEditableError();
        }
    }
    hasPermission(permissionId) {
        return (this.props.rolePermission?.some((rp) => rp.permissionId === permissionId) ?? false);
    }
    /** Returns only the permissionIds from the input NOT already assigned to this role. */
    filterUnassigned(permissionIds) {
        return permissionIds.filter((id) => !this.hasPermission(id));
    }
    /** Returns only the permissionIds from the input that ARE currently assigned to this role. */
    filterAssigned(permissionIds) {
        return permissionIds.filter((id) => this.hasPermission(id));
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=role.entity.js.map