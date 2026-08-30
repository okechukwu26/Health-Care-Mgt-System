import { Router, Request, Response } from "express";
import {
  getUploader,
  extractFileUrl,
  extractFileKey,
} from "../../config/upload";
import { configs } from "../../config/app.config";
import { successHandler } from "../../shared/middleware/successHandler";

const router = Router();

// No provider passed — falls back to process.env.UPLOAD_PROVIDER
const uploader = getUploader();
/**
 * @openapi
 * /api/v1/upload:
 *   post:
 *     tags:
 *       - Upload
 *     summary: Upload an image
 *     description: >
 *       Uploads a single image file to the currently configured storage
 *       provider (S3 or Cloudinary, controlled by the UPLOAD_PROVIDER
 *       environment variable). Returns the public URL and storage key
 *       of the uploaded asset.
 *     operationId: uploadImage
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: JPEG, PNG, WEBP, or GIF file, max 5MB
 *     responses:
 *       "201":
 *         description: File uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     url:
 *                       type: string
 *                       example: https://my-bucket.s3.amazonaws.com/uploads/1719999999999-123456789.png
 *                     key:
 *                       type: string
 *                       example: uploads/1719999999999-123456789.png
 *                     provider:
 *                       type: string
 *                       enum: [s3, cloudinary]
 *                       example: s3
 *       "400":
 *         description: No file uploaded, or invalid file type
 *       "401":
 *         description: Unauthorized
 *       "413":
 *         description: File exceeds the 5MB size limit
 */

router.post("/", uploader.single("image"), (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const data = {
    url: extractFileUrl(req.file),
    key: extractFileKey(req.file),
    provider: configs.UPLOAD_PROVIDER || "s3",
  };

  successHandler(res, {
    data,
    message: "file uploaded",
    statusCode: 201,
  });
});

export { router as UploadRouter };
