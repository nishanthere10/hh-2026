"use client";

export async function convertHeicToPng(file: File): Promise<File> {
  try {
    const heic2any = (await import("heic2any")).default;

    const converted = await heic2any({
      blob: file,
      toType: "image/png",
    });

    if (converted instanceof Blob) {
      return new File([converted], file.name.replace(/\.heic$/i, ".png"), {
        type: "image/png",
      });
    }

    if (Array.isArray(converted)) {
      const blob = converted[0] as Blob;
      return new File([blob], file.name.replace(/\.heic$/i, ".png"), {
        type: "image/png",
      });
    }

    throw new Error("Unexpected heic2any response");
  } catch (err) {
    throw new Error(`HEIC conversion failed: ${err}`);
  }
}
