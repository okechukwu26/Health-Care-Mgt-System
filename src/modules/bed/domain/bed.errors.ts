import { NotFoundError, BadRequestError } from "../../../errors";

export class BedNotFoundError extends NotFoundError {
  constructor(message = "Bed not found") {
    super(message);
    this.name = "BedNotFoundError";
  }
}

export class WardNotFoundError extends NotFoundError {
  constructor(message = "Ward not found") {
    super(message);
    this.name = "WardNotFoundError";
  }
}

export class RoomNotFoundError extends NotFoundError {
  constructor(message = "Room not found") {
    super(message);
    this.name = "RoomNotFoundError";
  }
}

export class BedValidationError extends BadRequestError {
  constructor(message = "Bed validation failed") {
    super(message);
    this.name = "BedValidationError";
  }
}
