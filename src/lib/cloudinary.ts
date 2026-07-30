import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export { cloudinary };

/** Generate a signed upload URL for direct browser → Cloudinary uploads */
export function generateUploadSignature(folder: string) {
  const timestamp = Math.round(new Date().getTime() / 1000);
  const params = { timestamp, folder };
  const signature = cloudinary.utils.api_sign_request(
    params,
    process.env.CLOUDINARY_API_SECRET!
  );
  return {
    timestamp,
    signature,
    api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY!,
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!,
    folder,
  };
}

/** Build an optimised Cloudinary URL */
export function getOptimisedUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: string;
  } = {}
) {
  return cloudinary.url(publicId, {
    fetch_format: options.format ?? "auto",
    quality: options.quality ?? "auto",
    width: options.width,
    height: options.height,
    crop: options.width || options.height ? "fill" : undefined,
    gravity: "auto",
    secure: true,
  });
}
