import { BadRequestError } from "../../../errors";
import { Membership } from "../../../generated/prisma/client";
import { LocationStatus, LocationType } from "../../../generated/prisma/enums";
import { v7 as uuidv7 } from "uuid";

export interface LocationImageProps {
  id?: string;
  url: string;
  fileName?: string;
  mimeType?: string;
  size?: number;
  sortOrder?: number;
  isPrimary?: boolean;
}
export interface GeographyRef {
  id: string;
  name: string;
}

export interface LocationProps {
  id: string;
  tenantId: string;
  code: string;
  name: string;
  type: LocationType;
  isOperational: boolean;

  stateProvince?: string;
  memberCreatedById: string;
  countryId: string;
  stateId?: string;
  cityId?: string;

  // Denormalized display data — populated from relations on read,
  // never written directly. Absent on a freshly-created entity.
  country?: GeographyRef | null;
  state?: GeographyRef | null;
  city?: GeographyRef | null;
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

  locationImages?: LocationImageProps[];
}

export type LocationUpdateInput = Partial<
  Pick<
    LocationProps,
    | "addressLine1"
    | "addressLine2"
    | "code"
    | "latitude"
    | "longitude"
    | "name"
    | "phone"
    | "postalCode"
    | "timezone"
    | "countryId"
    | "stateId"
    | "cityId"
    | "status"
    | "type"
    | "countryId"
    | "stateId"
    | "cityId"
  >
> & {
  cityName?: string;
  isOperational?: string;
};

export class locationEntity {
  private constructor(private props: LocationProps) {}

  static create(input: {
    tenantId: string;
    code: string;
    name: string;
    isOperational: boolean;

    locationType: LocationType;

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
    countryId: string;
    stateId?: string;
    cityId?: string;
    status: LocationStatus;
    locationImages?: LocationImageProps[];
  }) {
    return new locationEntity({
      id: uuidv7(),
      tenantId: input.tenantId,
      code: input.code,
      name: input.name,
      type: input.locationType,
      countryId: input.countryId,
      country: null,
      city: null,
      state: null,
      ...(input.stateId !== undefined && { stateId: input.stateId }),
      ...(input.cityId !== undefined && { cityId: input.cityId }),
      isOperational: input.isOperational,

      parentLocation: null,
      memberCreatedBy: null,
      status: input.status,
      ...(input.parentLocationId && {
        parentLocationId: input.parentLocationId,
      }),
      memberCreatedById: input.memberCreatedById,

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

      ...(input.locationImages?.length && {
        locationImages: input.locationImages,
      }),
    });
  }

  static reconstitute(props: LocationProps): locationEntity {
    return new locationEntity(props);
  }

  isActive(status: LocationStatus): void {
    if (status !== LocationStatus.ACTIVE) {
      throw new BadRequestError("this location is not active");
    }
  }
  updateLocation(input: LocationUpdateInput): void {
    Object.assign(this.props, input);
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

  get country(): GeographyRef | undefined | null {
    return this.props.country;
  }
  get parentLocationId(): string | undefined {
    return this.props.parentLocationId;
  }
  get membershipId(): string {
    return this.props.memberCreatedById;
  }

  get state(): GeographyRef | undefined | null {
    return this.props.state;
  }
  get countryId(): string {
    return this.props.countryId;
  }
  get stateId(): string | undefined {
    return this.props.stateId;
  }
  get cityId(): string | undefined {
    return this.props.cityId;
  }
  get status(): LocationStatus | undefined {
    return this.props.status;
  }

  get city(): GeographyRef | undefined | null {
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

  get locationImages(): LocationImageProps[] | undefined {
    return this.props.locationImages;
  }

  toProps(): Readonly<LocationProps> {
    return this.props;
  }
}
