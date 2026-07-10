import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";

export type UploadedDocument = {
  fieldId: string;
  originalName: string;
  publicId: string;
  secureUrl: string;
  resourceType: string;
  format?: string;
  bytes: number;
};

const maxUploadBytes = 8 * 1024 * 1024;
const allowedUploadTypes = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

function configureCloudinary() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary credentials are required before uploading files.");
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
}

export async function uploadWaitlistDocument(file: File, fieldId: string) {
  if (file.size > maxUploadBytes) {
    throw new Error(`${file.name} is larger than the 8MB upload limit.`);
  }

  if (!allowedUploadTypes.has(file.type)) {
    throw new Error(`${file.name} must be a PDF, JPG, PNG, or WEBP file.`);
  }

  configureCloudinary();

  const buffer = Buffer.from(await file.arrayBuffer());

  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "surecova/waitlist",
        resource_type: "auto",
        use_filename: true,
        unique_filename: true,
      },
      (error, response) => {
        if (error || !response) {
          reject(error ?? new Error("Cloudinary upload failed."));
          return;
        }

        resolve(response);
      }
    );

    stream.end(buffer);
  });

  return {
    fieldId,
    originalName: file.name,
    publicId: result.public_id,
    secureUrl: result.secure_url,
    resourceType: result.resource_type,
    format: result.format,
    bytes: result.bytes,
  } satisfies UploadedDocument;
}
