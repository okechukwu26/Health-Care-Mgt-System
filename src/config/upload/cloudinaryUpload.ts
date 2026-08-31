import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { v2 as cloudinary, UploadApiOptions } from "cloudinary";
import { UploadApiResponse } from "cloudinary";

import { configs } from "../app.config";

cloudinary.config({
  cloud_name: configs.CLOUDINARY_CLOUD_NAME!,
  api_key: configs.CLOUDINARY_API_KEY!,
  api_secret: configs.CLOUDINARY_API_SECRET_KEY!,
});

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/pdf",
];
export const cloudinaryUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      return cb(
        new Error("Invalid file type. Only JPEG, PNG, WEBP, PDF, GIF allowed."),
      );
    }
    cb(null, true);
  },
});
export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
  originalName: string;
  mimeType: string;
  size: number;
}
const uploadBuffer = (
  buffer: Buffer,
  mimetype: string,
): Promise<UploadApiResponse> => {
  return new Promise((resolve, reject) => {
    const resourceType = mimetype === "application/pdf" ? "raw" : "image";

    const options: UploadApiOptions = {
      folder: "uploads",
      public_id: `${Date.now()}-${Math.round(Math.random() * 1e9)}`,
      resource_type: resourceType,
      ...(resourceType === "image" && {
        transformation: [{ quality: "auto", fetch_format: "auto" }],
      }),
    };

    const stream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => {
        if (error || !result)
          return reject(error ?? new Error("Upload failed"));
        resolve(result);
      },
    );

    stream.end(buffer);
  });
};

export const uploadFilesToCloudinary = async (
  files: Express.Multer.File[],
  concurrency = 3, // avoid hammering the API
): Promise<CloudinaryUploadResult[]> => {
  const results: CloudinaryUploadResult[] = [];

  // Process in chunks to respect concurrency limit
  for (let i = 0; i < files.length; i += concurrency) {
    const chunk = files.slice(i, i + concurrency);
    const chunkResults = await Promise.all(
      chunk.map(async (file) => {
        const result = await uploadBuffer(file.buffer, file.mimetype);
        return {
          url: result.secure_url,
          publicId: result.public_id,
          originalName: file.originalname,
          mimeType: file.mimetype,
          size: file.size,
        };
      }),
    );
    results.push(...chunkResults);
  }

  return results;
};

export { cloudinary };
