import { Router, Request, Response } from "express";
import {
  getUploader,
  extractFileUrl,
  extractFileKey,
  UploadProvider,
} from "../../config/upload";
import { configs } from "../../config/app.config";
import { successHandler } from "../../shared/middleware/successHandler";
import { uploadFilesToCloudinary } from "../../config/upload/cloudinaryUpload";

const router = Router();

const uploader = getUploader();

router.post(
  "/",
  uploader.single("image"),
  async (req: Request, res: Response) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const files = req.file as Express.Multer.File;
    const provider = (configs.UPLOAD_PROVIDER as UploadProvider) || "s3";
    const images = await (async () => {
      if (provider === "cloudinary") {
        const uploaded = await uploadFilesToCloudinary([files]);
        return uploaded.map((f) => ({
          url: f.url,
          key: f.publicId,
          provider,
          fileName: f.originalName,
          mimeType: f.mimeType,
          size: f.size,
        }));
      }

      return [files].map((file) => ({
        url: extractFileUrl(file),
        key: extractFileKey(file),
        provider,
        fileName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
      }));
    })();

    successHandler(res, {
      data: images[0],
      message: "file uploaded",
      statusCode: 201,
    });
  },
);

export { router as UploadRouter };
