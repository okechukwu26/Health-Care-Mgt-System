import { Response } from "express";

interface SuccessBody {
  data?: any;
  statusCode: number;
  message: string;
}

export function successHandler(res: Response, payload: SuccessBody) {
  const { statusCode, message, data } = payload;
  return res.status(payload.statusCode).json({
    success: true,
    statusCode,
    message,
    data,
  });
}
