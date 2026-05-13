type CloudinaryUploadResponse = {
  secure_url?: string;
  url?: string;
  public_id?: string;
};

const CLOUD_NAME = process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() ?? '';
const UPLOAD_PRESET = process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET?.trim() ?? '';

export const uploadProductImage = async (userId: string, imageUri: string): Promise<string> => {
  if (!CLOUD_NAME) {
    throw new Error('Missing EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME.');
  }

  if (!UPLOAD_PRESET) {
    throw new Error('Missing EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET.');
  }

  const formData = new FormData();
  console.log('Uploading product image to Cloudinary', { userId, imageUri, cloudName: CLOUD_NAME });
  formData.append('file', {
    uri: imageUri,
    type: 'image/jpeg',
    name: `product-${userId}-${Date.now()}.jpg`,
  } as any);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('folder', `products/${userId}`);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const body = (await response.text().catch(() => '')) || response.statusText;
    throw new Error(`Cloudinary upload failed (${response.status}): ${body}`);
  }

  const data = (await response.json()) as CloudinaryUploadResponse;
  const assetUrl = data.secure_url ?? data.url;

  if (!assetUrl) {
    throw new Error('Cloudinary upload did not return an image URL.');
  }

  console.log('Cloudinary upload complete', { userId, publicId: data.public_id, assetUrl });

  return assetUrl;
};
