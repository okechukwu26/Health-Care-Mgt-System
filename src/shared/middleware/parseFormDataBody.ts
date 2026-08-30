import { Request, Response, NextFunction } from "express";

const BOOLEAN_FIELDS = ["isOperational", "isActive"];
const NUMBER_FIELDS = ["latitude", "longitude"];

export function parseFormDataBody(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  for (const field of BOOLEAN_FIELDS) {
    if (req.body[field] !== undefined) {
      req.body[field] = req.body[field] === "true" || req.body[field] === true;
    }
  }

  for (const field of NUMBER_FIELDS) {
    if (req.body[field] !== undefined && req.body[field] !== "") {
      const parsed = Number(req.body[field]);
      req.body[field] = Number.isNaN(parsed) ? req.body[field] : parsed;
    } else if (req.body[field] === "") {
      delete req.body[field]; // treat empty string as "not provided" for optional fields
    }
  }

  next();
}
