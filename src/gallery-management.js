/**
 * VIDRIERA — operaciones locales de administración de galerías.
 * No sustituyen autorización ni persistencia del servidor.
 */
"use strict";

const nowIso = () => new Date().toISOString();

export function transitionGallery(gallery, nextStatus) {
  const allowed = {
    draft: ["closed", "archived"],
    confirmed: ["closed", "archived", "draft"],
    closed: ["draft", "archived"],
    archived: ["draft"]
  };
  if (!gallery || !allowed[gallery.status || (gallery.confirmed ? "confirmed" : "draft")]?.includes(nextStatus)) {
    throw new Error("Ese cambio de estado no está permitido.");
  }
  const now = nowIso();
  return {
    ...gallery,
    status: nextStatus,
    confirmed: nextStatus === "confirmed",
    confirmedAt: nextStatus === "confirmed" ? (gallery.confirmedAt || now) : null,
    closedAt: nextStatus === "closed" ? now : null,
    archivedAt: nextStatus === "archived" ? now : null,
    updatedAt: now,
    updated: nextStatus === "closed" ? "Cerrada" : nextStatus === "archived" ? "Archivada" : "Reabierta"
  };
}

export function duplicateGallery(gallery, idFactory = () => "local-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8)) {
  if (!gallery) throw new Error("No se encontró la galería.");
  const now = nowIso();
  return {
    ...gallery,
    id: idFactory(),
    name: (gallery.name || "Sesión") + " · copia",
    selected: [],
    confirmed: false,
    status: "draft",
    confirmedAt: null,
    closedAt: null,
    archivedAt: null,
    createdAt: now,
    updatedAt: now,
    updated: "Copia local creada"
  };
}

export function buildBackup(galleries, createdAt = nowIso()) {
  if (!Array.isArray(galleries)) throw new Error("No hay galerías válidas para respaldar.");
  return {
    format: "vidriera-local-backup",
    version: 1,
    createdAt,
    warning: "Respaldo local de demostración. No contiene fotografías ni datos del servidor.",
    galleries
  };
}

export function parseBackup(raw) {
  let data;
  try { data = typeof raw === "string" ? JSON.parse(raw) : raw; }
  catch { throw new Error("El archivo no contiene un JSON válido."); }
  if (!data || data.format !== "vidriera-local-backup" || data.version !== 1 || !Array.isArray(data.galleries)) {
    throw new Error("El archivo no es un respaldo VIDRIERA compatible.");
  }
  if (data.galleries.length > 5000) throw new Error("El respaldo supera el máximo de 5.000 galerías.");
  const seen = new Set();
  const galleries = data.galleries.map((g, index) => {
    if (!g || typeof g !== "object" || typeof g.id !== "string" || !g.id || typeof g.name !== "string" || typeof g.client !== "string") {
      throw new Error("La galería " + (index + 1) + " tiene datos incompletos.");
    }
    if (seen.has(g.id)) throw new Error("El respaldo contiene identificadores repetidos.");
    seen.add(g.id);
    if (!Array.isArray(g.selected) || g.selected.length > 500) throw new Error("La selección de una galería no es válida.");
    const limit = Number(g.limit);
    if (!Number.isInteger(limit) || limit < 0 || limit > 500 || (limit > 0 && g.selected.length > limit)) {
      throw new Error("Una galería tiene un límite o selección inválidos.");
    }
    const status = ["draft", "confirmed", "closed", "archived"].includes(g.status) ? g.status : (g.confirmed ? "confirmed" : "draft");
    return { ...g, limit, status, confirmed: status === "confirmed", selected: [...new Set(g.selected.map(String))] };
  });
  return galleries;
}
