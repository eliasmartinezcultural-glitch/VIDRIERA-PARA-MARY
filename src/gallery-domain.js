/**
 * VIDRIERA — reglas puras del dominio de galerías y selecciones.
 * No accede al DOM, red ni almacenamiento.
 */
"use strict";

export function validateGalleryInput({ name, client, limit }) {
  const cleanName = String(name ?? "").trim();
  const cleanClient = String(client ?? "").trim();
  const numericLimit = Number(limit);
  if (!cleanName) throw new Error("Ingresá un nombre para la sesión.");
  if (cleanName.length > 100) throw new Error("El nombre de la sesión supera los 100 caracteres.");
  if (!cleanClient) throw new Error("Ingresá el nombre del cliente.");
  if (cleanClient.length > 100) throw new Error("El nombre del cliente supera los 100 caracteres.");
  if (!Number.isInteger(numericLimit) || numericLimit < 0 || numericLimit > 500) {
    throw new Error("El límite debe ser un número entero entre 0 y 500.");
  }
  return { name: cleanName, client: cleanClient, limit: numericLimit };
}

export function createGalleryRecord(input, now = new Date()) {
  const clean = validateGalleryInput(input);
  return {
    id: globalThis.crypto?.randomUUID?.() || "local-" + now.getTime().toString(36) + "-" + Math.random().toString(36).slice(2, 10),
    ...clean,
    selected: [],
    confirmed: false,
    selectionStatus: "draft",
    status: "draft",
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    updated: "Creada en esta demostración"
  };
}

export function toggleSelection(gallery, photoId) {
  if (!gallery || !photoId) throw new Error("No se pudo identificar la galería o fotografía.");
  if (gallery.status === "closed" || gallery.status === "archived") {
    return { ok: false, reason: "Esta galería está cerrada.", gallery };
  }
  const selected = Array.isArray(gallery.selected) ? [...gallery.selected] : [];
  const index = selected.indexOf(photoId);
  if (index >= 0) selected.splice(index, 1);
  else {
    if (gallery.limit > 0 && selected.length >= gallery.limit) {
      return { ok: false, reason: "Llegaste al máximo de " + gallery.limit + " fotografías.", gallery };
    }
    selected.push(photoId);
  }
  return {
    ok: true,
    gallery: {
      ...gallery,
      selected,
      confirmed: false,
      selectionStatus: "draft",
      confirmedAt: null,
      updatedAt: new Date().toISOString(),
      updated: "Modificada en esta demostración"
    }
  };
}

export function confirmGallerySelection(gallery) {
  if (!gallery) throw new Error("No hay una galería seleccionada.");
  if (gallery.status === "closed" || gallery.status === "archived") {
    throw new Error("No se puede confirmar una galería cerrada.");
  }
  if (!Array.isArray(gallery.selected) || gallery.selected.length === 0) {
    throw new Error("Elegí al menos una fotografía antes de confirmar.");
  }
  if (new Set(gallery.selected).size !== gallery.selected.length) {
    throw new Error("La selección contiene fotografías repetidas.");
  }
  if (gallery.limit > 0 && gallery.selected.length > gallery.limit) {
    throw new Error("La selección supera el límite permitido.");
  }
  const now = new Date().toISOString();
  return {
    ...gallery,
    confirmed: true,
    selectionStatus: "confirmed",
    confirmedAt: now,
    updatedAt: now,
    updated: "Selección confirmada en esta demostración"
  };
}

export function galleryProgress(gallery) {
  const count = Array.isArray(gallery?.selected) ? gallery.selected.length : 0;
  if (!gallery?.limit) return 0;
  return Math.min(100, count / gallery.limit * 100);
}
