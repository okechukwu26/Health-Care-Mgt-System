export const DATABASE_URL = process.env.DATABASE_URL as string;

export const JWT_AUTH_SECRET = process.env.JWT_AUTH_SECRET as string;
export const RESEND_API_KEY = process.env.RESEND_API_KEY as string;
export const FROM = process.env.FROM as string;
export const APP_URL = process.env.APP_URL as string;
export const REDIS_URL = process.env.REDIS_URL as string;
export const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
export const CLOUDINARY_CLOUD_NAME = process.env
  .CLOUDINARY_CLOUD_NAME as string;
export const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY as string;
export const CLOUDINARY_API_SECRET_KEY = process.env
  .CLOUDINARY_API_SECRET_KEY as string;
export const UPLOAD_PROVIDER = process.env.UPLOAD_PROVIDER as string;
export const AWS_REGION = process.env.AWS_REGION as string;
export const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID as string;
export const AWS_SECRET_ACCESS_KEY = process.env
  .AWS_SECRET_ACCESS_KEY as string;
export const AWS_S3_BUCKET = process.env.AWS_S3_BUCKET as string;
export const SMTP_HOST = process.env.SMTP_HOST as string;
export const SMTP_USER = process.env.SMTP_USER as string;
export const SMTP_PASS = process.env.SMTP_KEY as string;
export const SMTP_PORT = Number(process.env.SMTP_PORT) || 587;
export const SMTP_SECURE = process.env.SMTP_SECURE === "true";

export const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
export const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET;
export const FLUTTERWAVE_SECRET_KEY = process.env.FLUTTERWAVE_SECRET_KEY;
export const FLUTTERWAVE_WEBHOOK_HASH = process.env.FLUTTERWAVE_WEBHOOK_HASH;
