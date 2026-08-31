import { s3Upload } from "./s3Upload";
import { cloudinaryUpload } from "./cloudinaryUpload";
import { Request } from "express";
import { configs } from "../app.config";

export type UploadProvider = "s3" | "cloudinary";

export const getUploader = (
  provider: UploadProvider = (configs.UPLOAD_PROVIDER as UploadProvider) ||
    "s3",
) => {
  return provider === "cloudinary" ? cloudinaryUpload : s3Upload;
};

// Normalizes the uploaded file object into a consistent shape regardless of provider
export const extractFileUrl = (file: Express.Multer.File): string => {
  if ("location" in file) return (file as any).location; // multer-s3
  if ("path" in file) return (file as any).path; // multer-storage-cloudinary
  throw new Error(
    `Could not extract file URL from upload result. ` +
      `Provider may be misconfigured or file was buffered in memory. ` +
      `Available keys: ${Object.keys(file).join(", ")}`,
  );
};

export const extractFileKey = (file: Express.Multer.File): string => {
  // s3 object key (for deletion later)
  if ("key" in file) return (file as any).key;
  // cloudinary public_id
  if ("filename" in file) return (file as any).filename;
  throw new Error("Could not extract file key from upload result");
};
