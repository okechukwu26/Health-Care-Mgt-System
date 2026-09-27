import { BedStatus } from "../../../generated/prisma/enums";

export interface BedProps {
  id: string;
  tenantId: string;
  wardId: string;
  roomId?: string | null | undefined;
  code: string;
  name?: string | null | undefined;
  bedType?: string | null | undefined;
  status: BedStatus;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null | undefined;
  ward?: WardProps | null | undefined;
  room?: RoomProps | null | undefined;
}

export class BedEntity {
  constructor(private readonly props: BedProps) {}

  get id(): string { return this.props.id; }
  get tenantId(): string { return this.props.tenantId; }
  get wardId(): string { return this.props.wardId; }
  get roomId(): string | null | undefined { return this.props.roomId; }
  get code(): string { return this.props.code; }
  get name(): string | null | undefined { return this.props.name; }
  get bedType(): string | null | undefined { return this.props.bedType; }
  get status(): BedStatus { return this.props.status; }
  get ward(): WardProps | null | undefined { return this.props.ward; }
  get room(): RoomProps | null | undefined { return this.props.room; }

  isAvailable(): boolean {
    return this.props.status === BedStatus.AVAILABLE;
  }

  toJSON(): BedProps {
    return { ...this.props };
  }
}

export interface RoomProps {
  id: string;
  tenantId: string;
  wardId: string;
  code: string;
  name?: string | null | undefined;
  roomType?: string | null | undefined;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null | undefined;
  ward?: WardProps | null | undefined;
  beds?: BedProps[] | undefined;
}

export class RoomEntity {
  constructor(private readonly props: RoomProps) {}

  get id(): string { return this.props.id; }
  get tenantId(): string { return this.props.tenantId; }
  get wardId(): string { return this.props.wardId; }
  get code(): string { return this.props.code; }
  get name(): string | null | undefined { return this.props.name; }
  get isActive(): boolean { return this.props.isActive; }
  get beds(): BedProps[] | undefined { return this.props.beds; }

  toJSON(): RoomProps {
    return { ...this.props };
  }
}

export interface WardProps {
  id: string;
  tenantId: string;
  locationId: string;
  code: string;
  name: string;
  wardType?: string | null | undefined;
  capacity: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null | undefined;
  rooms?: RoomProps[] | undefined;
  beds?: BedProps[] | undefined;
}

export class WardEntity {
  constructor(private readonly props: WardProps) {}

  get id(): string { return this.props.id; }
  get tenantId(): string { return this.props.tenantId; }
  get locationId(): string { return this.props.locationId; }
  get code(): string { return this.props.code; }
  get name(): string { return this.props.name; }
  get wardType(): string | null | undefined { return this.props.wardType; }
  get capacity(): number { return this.props.capacity; }
  get isActive(): boolean { return this.props.isActive; }
  get rooms(): RoomProps[] | undefined { return this.props.rooms; }
  get beds(): BedProps[] | undefined { return this.props.beds; }

  toJSON(): WardProps {
    return { ...this.props };
  }
}
