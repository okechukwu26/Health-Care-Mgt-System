import { LocationStatus, LocationType } from "../../../generated/prisma/enums";
export interface LocationProps {
    id: string;
    tenantId: string;
    code: string;
    name: string;
    type: LocationType;
    isOperational: boolean;
    country: string;
    stateProvince?: string;
    memberCreatedById: string;
    city?: string;
    addressLine1?: string;
    addressLine2?: string;
    postalCode?: string;
    status: LocationStatus;
    timezone?: string;
    phone?: string;
    latitude?: number;
    longitude?: number;
    email?: string;
    parentLocationId?: string;
    parentLocation?: {
        name: string;
        id: string;
    } | null;
    memberCreatedBy: {
        user: {
            firstName: string;
            lastName: string;
            id: string;
        };
    } | null;
}
export type LocationUpdateInput = Partial<Pick<LocationProps, "addressLine1" | "addressLine2" | "city" | "code" | "latitude" | "longitude" | "name" | "phone" | "postalCode" | "timezone" | "stateProvince" | "country" | "status">>;
export declare class locationEntity {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        code: string;
        name: string;
        isOperational: boolean;
        country: string;
        locationType: LocationType;
        stateProvince?: string;
        city?: string;
        addressLine1?: string;
        addressLine2?: string;
        postalCode?: string;
        timezone?: string;
        phone?: string;
        latitude?: number;
        longitude?: number;
        email?: string;
        parentLocationId?: string;
        memberCreatedById: string;
        status: LocationStatus;
    }): locationEntity;
    static reconstitute(props: LocationProps): locationEntity;
    isActive(status: LocationStatus): void;
    updateLocation(input: LocationUpdateInput): void;
    get id(): string;
    get tenantId(): string;
    get code(): string;
    get name(): string;
    get type(): LocationType;
    get isOperational(): boolean;
    get country(): string;
    get parentLocationId(): string | undefined;
    get membershipId(): string;
    get stateProvince(): string | undefined;
    get city(): string | undefined;
    get addressLine1(): string | undefined;
    get addressLine2(): string | undefined;
    get postalCode(): string | undefined;
    get timezone(): string | undefined;
    get phone(): string | undefined;
    get latitude(): number | undefined;
    get longitude(): number | undefined;
    get email(): string | undefined;
    toProps(): Readonly<LocationProps>;
}
//# sourceMappingURL=location.entity.d.ts.map