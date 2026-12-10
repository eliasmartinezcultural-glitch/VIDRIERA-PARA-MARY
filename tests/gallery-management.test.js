import test from "node:test";
import assert from "node:assert/strict";
import { transitionGallery, duplicateGallery, buildBackup, parseBackup } from "../src/gallery-management.js";

const sample = {id:"g1",name:"Retratos",client:"Ana",limit:5,selected:["p1"],confirmed:false,status:"draft"};

test("permite cerrar y reabrir una galería", () => {
  const closed = transitionGallery(sample,"closed");
  assert.equal(closed.status,"closed");
  const reopened = transitionGallery(closed,"draft");
  assert.equal(reopened.status,"draft");
  assert.equal(reopened.closedAt,null);
});

test("archivar y duplicar no arrastra selecciones ni confirmaciones", () => {
  const archived = transitionGallery({...sample,status:"confirmed",confirmed:true},"archived");
  assert.equal(archived.status,"archived");
  const copy = duplicateGallery({...sample,confirmed:true,status:"confirmed"},()=>"g-copy");
  assert.equal(copy.id,"g-copy");
  assert.deepEqual(copy.selected,[]);
  assert.equal(copy.status,"draft");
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
});

test("rechaza transiciones no permitidas", () => {
  assert.throws(() => transitionGallery(sample,"confirmed"));
  assert.throws(() => transitionGallery({...sample,status:"archived"},"closed"));
});
