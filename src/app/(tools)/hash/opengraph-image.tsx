import { buildOgImage, OG_IMAGE_SIZE, OG_IMAGE_CONTENT_TYPE } from "@/lib/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function Image() {
  return buildOgImage("Hash & HMAC Generator", "MD5, SHA-1, SHA-256, SHA-512 and HMAC — for text or files, in your browser");
}
