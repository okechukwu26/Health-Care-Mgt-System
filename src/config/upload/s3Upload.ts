import multer from "multer";
import multerS3 from "multer-s3";
import { S3Client } from "@aws-sdk/client-s3";
import path from "path";
import { configs } from "../app.config";
import { currentTenantIdOrUndefined } from "../../shared/kernel/tenantContext";
import { buildTenantS3Key } from "../../modules/compliance/s3-private.service";

const s3Client = new S3Client({
  region: configs.AWS_REGION!,
  credentials: {
    accessKeyId: configs.AWS_ACCESS_KEY_ID!,
    secretAccessKey: configs.AWS_SECRET_ACCESS_KEY!,
  },
});

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const s3Upload = multer({
  storage: multerS3({
    s3: s3Client,
    bucket: configs.AWS_S3_BUCKET!,
    contentType: multerS3.AUTO_CONTENT_TYPE,
    metadata: (req, file, cb) => {
      cb(null, { fieldName: file.fieldname });
    },
    key: (req, file, cb) => {
      const tenantId = currentTenantIdOrUndefined();
      if (tenantId) {
        cb(null, buildTenantS3Key(tenantId, "documents", file.originalname));
        return;
      }
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const ext = path.extname(file.originalname);
      cb(null, `uploads/${uniqueSuffix}${ext}`);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      return cb(
        new Error(
          "Invalid file type. Only JPEG, PNG, WEBP, GIF, PDF, DOC, and DOCX are allowed.",
        ),
      );
    }
    cb(null, true);
  },
});
