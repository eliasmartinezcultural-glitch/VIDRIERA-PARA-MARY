import test from "node:test";
import assert from "node:assert/strict";
import { transitionGallery, duplicateGallery, buildBackup, parseBackup } from "../src/gallery-management.js";

const sample = {id:"g1",name:"Retratos",client:"Ana",limit:5,selected:["p1"],confirmed:false,selectionStatus:"draft",status:"draft"};

test("permite publicar, cerrar y reabrir una galería", () => {
  const active = transitionGallery(sample,"active");
  assert.equal(active.status,"active");
  const closed = transitionGallery(active,"closed");
  assert.equal(closed.status,"closed");
  const reopened = transitionGallery(closed,"draft");
  assert.equal(reopened.status,"draft");
  assert.equal(reopened.closedAt,null);
});

test("archivar y duplicar no arrastra selecciones ni confirmaciones", () => {
  const archived = transitionGallery({...sample,status:"active"},"archived");
  assert.equal(archived.status,"archived");
  const copy = duplicateGallery({...sample,confirmed:true,selectionStatus:"confirmed"},()=>"g-copy");
  assert.equal(copy.id,"g-copy");
  assert.deepEqual(copy.selected,[]);
  assert.equal(copy.status,"draft");
  assert.equal(copy.selectionStatus,"draft");
});

test("migra respaldos antiguos que usaban confirmed como estado de galería", () => {
  const legacy = {...sample,status:"confirmed",confirmed:true};
  const restored = parseBackup(JSON.stringify(buildBackup([legacy])));
  assert.equal(restored[0].status,"draft");
  assert.equal(restored[0].selectionStatus,"confirmed");
});

test("respaldo exportable y restauración validada", () => {
  const backup = buildBackup([sample],"2026-01-01T00:00:00.000Z");
  const restored = parseBackup(JSON.stringify(backup));
  assert.equal(restored.length,1);
  assert.equal(restored[0].id,"g1");
});

test("rechaza respaldos ajenos, IDs duplicados y selecciones por encima del límite", () => {
  assert.throws(() => parseBackup({format:"otro",version:1,galleries:[]}));
  assert.throws(() => parseBackup(buildBackup([sample,{...sample}])));
  assert.throws(() => parseBackup(buildBackup([{...sample,selected:["1","2","3","4","5","6"]}])));
  assert.throws(() => parseBackup(buildBackup([{...sample,selected:["p1","p1"]}])));
});

test("rechaza transiciones no permitidas y no acepta confirmed como estado de galería", () => {
  assert.throws(() => transitionGallery(sample,"confirmed"));
  assert.throws(() => transitionGallery({...sample,status:"archived"},"closed"));
});
