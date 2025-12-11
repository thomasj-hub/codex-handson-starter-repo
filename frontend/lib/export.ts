import JSZip from "jszip";
import { type GeneratedImage } from "./types";

async function resizeImage(dataUrl: string, size: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas not supported"));
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      canvas.toBlob((blob) => {
        if (!blob) return reject(new Error("Failed to export"));
        resolve(blob);
      }, "image/png");
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
}

export async function downloadPng(image: GeneratedImage) {
  const link = document.createElement("a");
  link.href = image.b64;
  link.download = `logo-${image.id}.png`;
  link.click();
}

export async function downloadBundle(image: GeneratedImage) {
  const zip = new JSZip();
  const sizes = [1024, 512, 256, 128, 64, 32];

  for (const size of sizes) {
    const blob = await resizeImage(image.b64, size);
    zip.file(`logo-${size}.png`, blob);
  }

  zip.file(
    "README.txt",
    `Generated concept. Please do a trademark search before use.\nContains AI-generated image metadata.\nDownloaded from LogoForge.\n`
  );

  const content = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(content);
  const link = document.createElement("a");
  link.href = url;
  link.download = "logoforge-bundle.zip";
  link.click();
  URL.revokeObjectURL(url);
}
