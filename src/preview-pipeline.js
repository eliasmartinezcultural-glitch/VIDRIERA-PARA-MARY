/**
 * VIDRIERA — preparación de previsualizaciones.
 *
 * Este módulo se ejecuta en el navegador del fotógrafo, antes de subir archivos.
 * Devuelve únicamente una copia reducida, recomprimida y con marca rasterizada.
 * La seguridad real depende de subir el original y esta preview a buckets privados
 * y de autorizar cada lectura desde el servidor.
 */
"use strict";

export const PREVIEW_CONFIG = Object.freeze({
  maxSide: 1600,
  maxInputBytes: 25 * 1024 * 1024,
  maxInputPixels: 60_000_000,
  jpegQuality: 0.78,
  watermark: "VIDRIERA · PREVISUALIZACIÓN",
  watermarkOpacity: 0.34
});

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

function assertImageFile(file, config) {
  if (!(file instanceof File)) throw new TypeError("El archivo seleccionado no es válido.");
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error("Formato no admitido. Usá JPG, PNG o WebP.");
  }
  if (file.size <= 0 || file.size > config.maxInputBytes) {
    throw new Error("La fotografía supera el tamaño permitido de 25 MB o está vacía.");
  }
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error("No se pudo generar la previsualización en este navegador."));
    }, type, quality);
  });
}

function paintWatermark(ctx, width, height, config) {
  const base = Math.max(15, Math.round(Math.min(width, height) * 0.035));
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-Math.PI / 6);
  ctx.font = "800 " + base + "px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = Math.max(2, base * 0.12);
  ctx.strokeStyle = "rgba(0,0,0,0.28)";
  ctx.fillStyle = "rgba(255,255,255," + config.watermarkOpacity + ")";
  const stepX = Math.max(260, base * 17);
  const stepY = Math.max(125, base * 7);
  for (let y = -height * 1.5; y <= height * 1.5; y += stepY) {
    for (let x = -width * 1.5; x <= width * 1.5; x += stepX) {
      ctx.strokeText(config.watermark, x, y);
      ctx.fillText(config.watermark, x, y);
    }
  }
  ctx.restore();
}

/**
 * @param {File} file Original elegido por el fotógrafo.
 * @param {{watermark?: string, maxSide?: number}} options Ajustes visuales limitados.
 * @returns {Promise<{blob: Blob, fileName: string, width: number, height: number, mimeType: string}>}
 */
export async function createWatermarkedPreview(file, options = {}) {
  const config = {
    ...PREVIEW_CONFIG,
    watermark: String(options.watermark || PREVIEW_CONFIG.watermark).slice(0, 64),
    maxSide: Math.min(2000, Math.max(600, Number(options.maxSide) || PREVIEW_CONFIG.maxSide))
  };
  assertImageFile(file, config);

  let bitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const sourceWidth = bitmap.width;
    const sourceHeight = bitmap.height;
    if (!sourceWidth || !sourceHeight || sourceWidth * sourceHeight > config.maxInputPixels) {
      throw new Error("La resolución de esta fotografía supera el límite de procesamiento.");
    }

    const scale = Math.min(1, config.maxSide / Math.max(sourceWidth, sourceHeight));
    const width = Math.max(1, Math.round(sourceWidth * scale));
    const height = Math.max(1, Math.round(sourceHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("Este navegador no permite procesar la imagen.");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(bitmap, 0, 0, width, height);
    paintWatermark(ctx, width, height, config);

    // Re-encode via canvas: the resulting Blob does not carry the source EXIF/GPS metadata.
    const blob = await canvasToBlob(canvas, "image/jpeg", config.jpegQuality);
    if (!blob.size) throw new Error("La previsualización quedó vacía.");

    const stem = file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]+/g, "-").slice(0, 70) || "foto";
    return {
      blob,
      fileName: stem + "-preview.jpg",
      width,
      height,
      mimeType: "image/jpeg"
    };
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("No se pudo procesar esta fotografía.");
  } finally {
    if (bitmap) bitmap.close();
  }
}
