import test from "node:test";
import assert from "node:assert/strict";
import { validateGalleryInput, createGalleryRecord, toggleSelection, confirmGallerySelection, galleryProgress } from "../src/gallery-domain.js";

test("valida y normaliza los datos de una sesión", () => {
  assert.deepEqual(validateGalleryInput({name:"  Retratos  ",client:" Ana ",limit:"10"}), {name:"Retratos",client:"Ana",limit:10});
  assert.throws(() => validateGalleryInput({name:"",client:"Ana",limit:10}));
  assert.throws(() => validateGalleryInput({name:"Sesión",client:"Ana",limit:501}));
});

test("crea una galería y una selección en borrador", () => {
  const gallery = createGalleryRecord({name:"Familia",client:"Ana",limit:5}, new Date("2026-01-01T00:00:00Z"));
  assert.equal(gallery.name, "Familia");
  assert.equal(gallery.status, "draft");
  assert.equal(gallery.selectionStatus, "draft");
  assert.deepEqual(gallery.selected, []);
});

test("respeta el máximo y permite quitar una favorita", () => {
  const gallery = {id:"g1",limit:1,selected:[],status:"draft",selectionStatus:"draft"};
  const first = toggleSelection(gallery,"p1");
  assert.equal(first.ok,true);
  const blocked = toggleSelection(first.gallery,"p2");
  assert.equal(blocked.ok,false);
  const removed = toggleSelection(first.gallery,"p1");
  assert.deepEqual(removed.gallery.selected,[]);
});

test("confirmar una selección no cambia el estado operativo de la galería", () => {
  const gallery = {id:"g1",limit:2,selected:["p1"],status:"active",selectionStatus:"draft"};
  assert.equal(galleryProgress(gallery),50);
  const confirmed = confirmGallerySelection(gallery);
  assert.equal(confirmed.status,"active");
  assert.equal(confirmed.selectionStatus,"confirmed");
  assert.equal(confirmed.confirmed,true);
  assert.throws(() => confirmGallerySelection({...gallery,selected:[]}));
});

test("editar una selección confirmada la devuelve a borrador sin cerrar la galería", () => {
  const confirmed = {id:"g1",limit:2,selected:["p1"],status:"active",selectionStatus:"confirmed",confirmed:true};
  const changed = toggleSelection(confirmed,"p2");
  assert.equal(changed.gallery.status,"active");
  assert.equal(changed.gallery.selectionStatus,"draft");
  assert.equal(changed.gallery.confirmed,false);
});

test("selecciones duplicadas son rechazadas", () => {
  assert.throws(() => confirmGallerySelection({id:"g1",limit:0,selected:["p1","p1"],status:"draft"}));
});

test("no permite seleccionar en galerías cerradas y no inventa progreso sin límite", () => {
  const result = toggleSelection({id:"g1",limit:0,selected:[],status:"closed"},"p1");
  assert.equal(result.ok,false);
  assert.equal(galleryProgress({limit:0,selected:["p1","p2"]}),0);
});
