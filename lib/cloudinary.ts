import { v2 as cloudinary } from 'cloudinary';

if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
}

export async function uploadBase64Image(dataUrl: string, folder = 'autoparts') {
  if (!process.env.CLOUDINARY_CLOUD_NAME) return { secure_url: dataUrl };
  return cloudinary.uploader.upload(dataUrl, { folder });
}
