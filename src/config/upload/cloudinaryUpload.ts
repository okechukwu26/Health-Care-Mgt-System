import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { v2 as cloudinary } from "cloudinary";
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

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => ({
    folder: "uploads",
    allowed_formats: ["jpg", "jpeg", "png", "webp", "pdf", "gif"],
    public_id: `${Date.now()}-${Math.round(Math.random() * 1e9)}`,
    transformation: [{ quality: "auto", fetch_format: "auto" }],
  }),
});

export const cloudinaryUpload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    console.log(file.mimetype);
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      return cb(
        new Error("Invalid file type. Only JPEG, PNG, WEBP, PDF, GIF allowed."),
      );
    }
    cb(null, true);
  },
});

export { cloudinary };
