# VIDRIERA

**Previsualización fotográfica y selección ordenada de clientes.**

VIDRIERA es una herramienta en desarrollo para fotógrafos. Mary podrá subir fotografías, organizarlas en galerías privadas y compartir un enlace para que otras personas revisen previews y seleccionen sus favoritas.

> VIDRIERA no vende, cobra, edita ni entrega originales. Mary conserva el control de los originales, el cobro y la entrega final.

## Estado real

**Estado: prototipo funcional local + reglas de dominio puras con pruebas automatizadas. Backend remoto todavía no desplegado.**

La interfaz de demostración permite crear galerías locales, buscar, filtrar, elegir fotos de muestra, aplicar límites y confirmar una selección en el mismo navegador. También permite cerrar, reabrir, archivar, restaurar y duplicar galerías, además de exportar/importar un respaldo local de sus datos. Las reglas de negocio están separadas en `src/gallery-domain.js` y tienen pruebas automatizadas. También incorpora una herramienta local para preparar previews con marca de agua desde el panel, sin subir archivos.

**Todavía no permite subir fotos a un servidor ni compartir galerías reales.** La preparación de previews ocurre localmente en el navegador y no equivale a una carga segura. No tiene autenticación, backend, base de datos ni almacenamiento remoto. No usar con fotografías privadas de clientes.

## Arquitectura prevista

Se propone Supabase para autenticación, base de datos, almacenamiento privado y funciones de servidor. GitHub Pages queda limitado al frontend.

- `docs/SUPABASE-SETUP.md` — decisión técnica y guía de preparación.
- `docs/DATABASE.sql` — modelo de datos y políticas RLS.
- `docs/API-CONTRACT.md` — operaciones necesarias del backend.
- `docs/STORAGE-SECURITY.md` — buckets privados y controles de imágenes.
- `docs/ARCHITECTURE.md` — arquitectura y permisos.
- `docs/PRODUCT-SPEC.md` — alcance y reglas del producto.
- `docs/ROADMAP.md` — fases de desarrollo.
- `docs/PILOT-VALIDATION.md` — entrevistas y validación con fotógrafos.
- `docs/SECURITY-CHECKLIST.md` — controles antes de producción.\n- `docs/PRODUCT-STATE-MACHINE.md` — estados, reglas de negocio y límites del prototipo.\n- `docs/GALLERY-MANAGEMENT.md` — cierre, archivo, duplicación y respaldos locales.\n- `tests/gallery-domain.test.js` — pruebas automatizadas de reglas de sesión y selección.\n- `package.json` — ejecutar `npm test`; no requiere dependencias externas.

## Protección de imágenes

Los originales deben permanecer en almacenamiento privado. El cliente recibe únicamente previsualizaciones reducidas con marca de agua aplicada sobre los píxeles, a través de una función que valida el enlace.

**Ninguna web puede garantizar que una persona no haga una captura de pantalla o fotografíe la pantalla con otro dispositivo.** El objetivo es impedir el acceso a originales y desalentar la copia casual, no prometer protección absoluta.

## Publicación del prototipo

Cuando GitHub Pages esté habilitado en **Settings → Pages**, usando `main` y carpeta `/(root)`, la dirección esperada será:

https://eliasmartinezcultural-glitch.github.io/VIDRIERA-PARA-MARY/

La publicación debe comprobarse abriendo la dirección en un navegador.

## Próximo hito

Crear el proyecto Supabase, configurar almacenamiento privado y funciones de servidor, y probar el circuito completo con imágenes de prueba antes de utilizar fotos de clientes.

## Créditos

Diseño, concepto, dirección de producto y desarrollo: **Elías Martínez · Ocarina Producciones**.

Crédito visible en la interfaz: **Diseño, producto y desarrollo: Elías Martínez · Ocarina Producciones**.


## Preparación de previsualizaciones

Se incorporó un módulo inicial en `src/preview-pipeline.js` que genera una copia JPG reducida (hasta 1600 px), comprimida y con marca de agua rasterizada. Al volver a codificar la imagen desde canvas, la copia no conserva los metadatos EXIF/GPS del original.

- [Documentación del motor de previews](docs/PREVIEW-PIPELINE.md)
- [Pruebas de aceptación y seguridad](docs/ACCEPTANCE-TESTS.md)
- [Laboratorio local para probar previews](tools/preview-lab.html)

**Estado:** el módulo está integrado en la pestaña Preparar fotos del panel. Procesa localmente y no sube archivos. No subir fotografías reales de clientes hasta desplegar y probar autenticación, buckets privados, autorización de previews y revocación de enlaces.


## Prueba local desde el panel

La pestaña **Preparar fotos** permite seleccionar hasta 20 archivos JPG, PNG o WebP y generar copias marcadas en el navegador. Los originales no se modifican ni se transmiten. Es una herramienta de preparación y validación visual, no un sistema de almacenamiento ni una galería compartida. La versión de servidor debe volver a validar y procesar las imágenes antes de hacerlas visibles a clientes.
\n\n## Calidad del código\n\nLas reglas de negocio están separadas de la interfaz y se ejecutan en pruebas automáticas con Node.js. GitHub Actions ejecuta `npm test` ante cada cambio en `main` y en pull requests. Esto valida reglas locales, no sustituye pruebas de navegador ni auditorías de seguridad del backend.\n\n\nLa administración de galerías y los respaldos siguen siendo locales al navegador. No generan enlaces privados ni sincronizan información con clientes.\n

## Nueva revisión profesional

Se completó una auditoría del producto, una especificación de experiencia para fotógrafo y cliente y una revisión de seguridad/privacidad. Estos documentos guían la siguiente etapa y no implican que las funciones descritas ya estén programadas.

- [Auditoría profesional del producto](docs/PROFESSIONAL-PRODUCT-AUDIT.md)
- [Especificación de experiencia del fotógrafo y cliente](docs/PHOTOGRAPHER-UX-SPEC.md)
- [Revisión de seguridad y privacidad 2026](docs/SECURITY-REVIEW-2026.md)

**Dirección de producto:** VIDRIERA será una herramienta enfocada en preparar, mostrar, seleccionar, confirmar y exportar selecciones fotográficas. No se ampliará a tienda, pagos, CRM ni entrega de originales en el MVP.


## Diseño editorial multidispositivo

Se incorporó una primera dirección de arte cálida y fotográfica, con adaptación para escritorio, tablet y móvil. La capa visual está separada en `src/responsive-art-direction.css` para facilitar su mantenimiento.

- [Dirección de arte y especificación responsive](docs/RESPONSIVE-ART-DIRECTION.md)
- [Hoja de estilos responsive](src/responsive-art-direction.css)

Esta actualización está integrada en el prototipo. Falta la validación visual manual en dispositivos físicos y pruebas de rendimiento.
