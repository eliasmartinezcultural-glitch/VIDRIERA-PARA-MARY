import test from "node:test";
import assert from "node:assert/strict";
import { validateGalleryInput, createGalleryRecord, toggleSelection, confirmGallerySelection, galleryProgress } from "../src/gallery-domain.js";

test("valida y normaliza los datos de una sesión", () => {
  assert.deepEqual(validateGalleryInput({name:"  Retratos  ",client:" Ana ",limit:"10"}), {name:"Retratos",client:"Ana",limit:10});
  assert.throws(() => validateGalleryInput({name:"",client:"Ana",limit:10}));
  assert.throws(() => validateGalleryInput({name:"Sesión",client:"Ana",limit:501}));
});

test("crea una galería vacía con estado de borrador", () => {
  const gallery = createGalleryRecord({name:"Familia",client:"Ana",limit:5}, new Date("2026-01-01T00:00:00Z"));
  assert.equal(gallery.name, "Familia");
  assert.equal(gallery.status, "draft");
  assert.deepEqual(gallery.selected, []);
});

test("respeta el máximo y permite quitar una favorita", () => {
  const gallery = {id:"g1",limit:1,selected:[],status:"draft"};
  const first = toggleSelection(gallery,"p1");
  assert.equal(first.ok,true);
  const blocked = toggleSelection(first.gallery,"p2");
  assert.equal(blocked.ok,false);
  const removed = toggleSelection(first.gallery,"p1");
  assert.deepEqual(removed.gallery.selected,[]);
});

test("confirma solo selecciones válidas y calcula progreso", () => {
  const gallery = {id:"g1",limit:2,selected:["p1"],status:"draft"};
  assert.equal(galleryProgress(gallery),50);
  assert.equal(confirmGallerySelection(gallery).status,"confirmed");
  assert.throws(() => confirmGallerySelection({...gallery,selected:[]}));
});

test("no permite seleccionar en galerías cerradas", () => {
  const result = toggleSelection({id:"g1",limit:0,selected:[],status:"closed"},"p1");
  assert.equal(result.ok,false);
});
