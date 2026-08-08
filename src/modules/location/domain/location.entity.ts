import { Membership } from "../../../generated/prisma/client";
import { LocationType } from "../../../generated/prisma/enums";
import { v7 as uuidv7 } from "uuid";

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
  timezone?: string;
  phone?: string;
  latitude?: number;
  longitude?: number;
  email?: string;
  parentLocationId?: string;
}

export class locationEntity {
  private constructor(private props: LocationProps) {}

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
  }) {
    return new locationEntity({
      id: uuidv7(),
      tenantId: input.tenantId,
      code: input.code,
      name: input.name,
      type: input.locationType,
      isOperational: input.isOperational,
      country: input.country,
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

  static reconstitute(props: LocationProps): locationEntity {
    return new locationEntity(props);
  }

  get id(): string {
    return this.props.id;
  }

  get tenantId(): string {
    return this.props.tenantId;
  }

  get code(): string {
    return this.props.code;
  }

  get name(): string {
    return this.props.name;
  }

  get type(): LocationType {
    return this.props.type;
  }

  get isOperational(): boolean {
    return this.props.isOperational;
  }

  get country(): string {
    return this.props.country;
  }
  get parentLocationId(): string | undefined {
    return this.props.parentLocationId;
  }
  get membershipId(): string {
    return this.props.memberCreatedById;
  }

  get stateProvince(): string | undefined {
    return this.props.stateProvince;
  }

  get city(): string | undefined {
    return this.props.city;
  }

  get addressLine1(): string | undefined {
    return this.props.addressLine1;
  }

  get addressLine2(): string | undefined {
    return this.props.addressLine2;
  }

  get postalCode(): string | undefined {
    return this.props.postalCode;
  }

  get timezone(): string | undefined {
    return this.props.timezone;
  }

  get phone(): string | undefined {
    return this.props.phone;
  }

  get latitude(): number | undefined {
    return this.props.latitude;
  }

  get longitude(): number | undefined {
    return this.props.longitude;
  }

  get email(): string | undefined {
    return this.props.email;
  }
  toProps(): Readonly<LocationProps> {
    return this.props;
  }
}
