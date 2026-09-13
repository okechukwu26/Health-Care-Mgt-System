import { NotFoundError, BadRequestError } from "../../../errors";

export class BedNotFoundError extends NotFoundError {
  constructor(message = "Bed not found") {
    super(message);
    this.name = "BedNotFoundError";
  }
}

export class BedNotAvailableError extends BadRequestError {
  constructor(message = "Selected bed is not currently available for occupancy") {
    super(message);
    this.name = "BedNotAvailableError";
  }
}

export class BedOccupancyNotFoundError extends NotFoundError {
  constructor(message = "Bed occupancy record not found") {
    super(message);
    this.name = "BedOccupancyNotFoundError";
  }
}

export class PatientAlreadyOccupyingBedError extends BadRequestError {
  constructor(message = "Patient is currently checked into an active bed. Please transfer or check out first.") {
    super(message);
    this.name = "PatientAlreadyOccupyingBedError";
  }
}

export class InvalidBedOccupancyStatusTransitionError extends BadRequestError {
  constructor(from: string, to: string) {
    super(`Cannot transition bed occupancy from ${from} to ${to}`);
    this.name = "InvalidBedOccupancyStatusTransitionError";
  }
}

export class BedOccupancyAlreadyCheckedOutError extends BadRequestError {
  constructor(message = "Bed occupancy is already checked out or completed") {
    super(message);
    this.name = "BedOccupancyAlreadyCheckedOutError";
  }
}

export class SameBedTransferError extends BadRequestError {
  constructor(message = "Cannot transfer patient to the same bed they currently occupy") {
    super(message);
    this.name = "SameBedTransferError";
  }
}
