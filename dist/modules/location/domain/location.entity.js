import { BadRequestError } from "../../../errors";
import { LocationStatus } from "../../../generated/prisma/enums";
import { v7 as uuidv7 } from "uuid";
export class locationEntity {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        return new locationEntity({
            id: uuidv7(),
            tenantId: input.tenantId,
            code: input.code,
            name: input.name,
            type: input.locationType,
            isOperational: input.isOperational,
            country: input.country,
            parentLocation: null,
            memberCreatedBy: null,
            status: input.status,
            ...(input.parentLocationId && {
                parentLocationId: input.parentLocationId,
            }),
            memberCreatedById: input.memberCreatedById,
            ...(input.stateProvince !== undefined && {
                stateProvince: input.stateProvince,
            }),
            ...(input.city !== undefined && {
                city: input.city,
            }),
            ...(input.addressLine1 !== undefined && {
                addressLine1: input.addressLine1,
            }),
            ...(input.addressLine2 !== undefined && {
                addressLine2: input.addressLine2,
            }),
            ...(input.postalCode !== undefined && {
                postalCode: input.postalCode,
            }),
            ...(input.timezone !== undefined && {
                timezone: input.timezone,
            }),
            ...(input.phone !== undefined && {
                phone: input.phone,
            }),
            ...(input.latitude !== undefined && {
                latitude: input.latitude,
            }),
            ...(input.longitude !== undefined && {
                longitude: input.longitude,
            }),
            ...(input.email !== undefined && {
                email: input.email,
            }),
        });
    }
    static reconstitute(props) {
        return new locationEntity(props);
    }
    isActive(status) {
        if (status !== LocationStatus.ACTIVE) {
            throw new BadRequestError("this location is not active");
        }
    }
    updateLocation(input) {
        Object.assign(this.props, input);
    }
    get id() {
        return this.props.id;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get code() {
        return this.props.code;
    }
    get name() {
        return this.props.name;
    }
    get type() {
        return this.props.type;
    }
    get isOperational() {
        return this.props.isOperational;
    }
    get country() {
        return this.props.country;
    }
    get parentLocationId() {
        return this.props.parentLocationId;
    }
    get membershipId() {
        return this.props.memberCreatedById;
    }
    get stateProvince() {
        return this.props.stateProvince;
    }
    get city() {
        return this.props.city;
    }
    get addressLine1() {
        return this.props.addressLine1;
    }
    get addressLine2() {
        return this.props.addressLine2;
    }
    get postalCode() {
        return this.props.postalCode;
    }
    get timezone() {
        return this.props.timezone;
    }
    get phone() {
        return this.props.phone;
    }
    get latitude() {
        return this.props.latitude;
    }
    get longitude() {
        return this.props.longitude;
    }
    get email() {
        return this.props.email;
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=location.entity.js.map