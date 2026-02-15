import { IMG_SIZE, RESIZE_SIZE, IMAGENET_MEAN, IMAGENET_STD } from './constants';

/**
 * Preprocess image for ONNX model inference.
 * Pipeline: Resize to 256 → center crop 224×224 → normalize (ImageNet) → NCHW Float32Array
 */
export async function preprocessImage(imageSource: HTMLImageElement | HTMLCanvasElement | ImageBitmap): Promise<Float32Array> {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  // Step 1: Resize to 256 maintaining aspect ratio
  let srcWidth: number;
  let srcHeight: number;

  if (imageSource instanceof HTMLImageElement) {
    srcWidth = imageSource.naturalWidth;
    srcHeight = imageSource.naturalHeight;
  } else if (imageSource instanceof HTMLCanvasElement) {
    srcWidth = imageSource.width;
    srcHeight = imageSource.height;
  } else {
    srcWidth = imageSource.width;
    srcHeight = imageSource.height;
  }

  const scale = RESIZE_SIZE / Math.min(srcWidth, srcHeight);
  const resizedWidth = Math.round(srcWidth * scale);
  const resizedHeight = Math.round(srcHeight * scale);

  canvas.width = resizedWidth;
  canvas.height = resizedHeight;
  ctx.drawImage(imageSource, 0, 0, resizedWidth, resizedHeight);

  // Step 2: Center crop to 224×224
  const cropX = Math.floor((resizedWidth - IMG_SIZE) / 2);
  const cropY = Math.floor((resizedHeight - IMG_SIZE) / 2);
  const croppedData = ctx.getImageData(cropX, cropY, IMG_SIZE, IMG_SIZE);
  const pixels = croppedData.data;

  // Step 3 & 4: Convert to float32, normalize with ImageNet stats, NCHW format
  const numPixels = IMG_SIZE * IMG_SIZE;
  const float32Data = new Float32Array(3 * numPixels);

  for (let i = 0; i < numPixels; i++) {
    const pixelOffset = i * 4; // RGBA
    // Channel R → index 0*numPixels+i, G → 1*numPixels+i, B → 2*numPixels+i
    float32Data[i] = (pixels[pixelOffset] / 255 - IMAGENET_MEAN[0]) / IMAGENET_STD[0];
    float32Data[numPixels + i] = (pixels[pixelOffset + 1] / 255 - IMAGENET_MEAN[1]) / IMAGENET_STD[1];
    float32Data[2 * numPixels + i] = (pixels[pixelOffset + 2] / 255 - IMAGENET_MEAN[2]) / IMAGENET_STD[2];
  }

  return float32Data;
}

/**
 * Create a thumbnail from an image source for storage
 */
export function createThumbnail(
  imageSource: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement,
  maxSize = 200
): string {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  let srcWidth: number;
  let srcHeight: number;

  if (imageSource instanceof HTMLVideoElement) {
    srcWidth = imageSource.videoWidth;
    srcHeight = imageSource.videoHeight;
  } else if (imageSource instanceof HTMLImageElement) {
    srcWidth = imageSource.naturalWidth;
    srcHeight = imageSource.naturalHeight;
  } else {
    srcWidth = imageSource.width;
    srcHeight = imageSource.height;
  }

  const scale = maxSize / Math.max(srcWidth, srcHeight);
  canvas.width = Math.round(srcWidth * scale);
  canvas.height = Math.round(srcHeight * scale);
  ctx.drawImage(imageSource, 0, 0, canvas.width, canvas.height);

  return canvas.toDataURL('image/jpeg', 0.7);
}
