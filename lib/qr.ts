import QRCode from "qrcode";

const cache = new Map<string, string>();

export async function generateQrDataUrl(
  text: string,
  size: number = 512,
  margin: number = 1
): Promise<string> {
  const key = `${text}|${size}|${margin}`;
  const cached = cache.get(key);
  if (cached) return cached;
  const dataUrl = await QRCode.toDataURL(text, {
    width: size,
    margin,
    errorCorrectionLevel: "H",
  });
  cache.set(key, dataUrl);
  return dataUrl;
}