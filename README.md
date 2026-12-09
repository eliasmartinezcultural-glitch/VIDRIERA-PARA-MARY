# VIDRIERA

**Previsualización fotográfica y selección ordenada de clientes.**

VIDRIERA es una herramienta en desarrollo para fotógrafos. Mary podrá subir fotografías, organizarlas en galerías privadas y compartir un enlace para que otras personas revisen previews y seleccionen sus favoritas.

> VIDRIERA no vende, cobra, edita ni entrega originales. Mary conserva el control de los originales, el cobro y la entrega final.

## Estado real

**Versión 2.0 — prototipo de experiencia interactivo. Backend diseñado, aún no desplegado.**

La interfaz de demostración permite crear galerías locales, buscar, filtrar, elegir fotos de muestra, aplicar límites y confirmar una selección en el mismo navegador. También incorpora una herramienta local para preparar previews con marca de agua desde el panel, sin subir archivos.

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
- `docs/SECURITY-CHECKLIST.md` — controles antes de producción.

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

Concepto y desarrollo: **Ocarina Producciones · Elías Martínez**.


## Preparación de previsualizaciones

Se incorporó un módulo inicial en `src/preview-pipeline.js` que genera una copia JPG reducida (hasta 1600 px), comprimida y con marca de agua rasterizada. Al volver a codificar la imagen desde canvas, la copia no conserva los metadatos EXIF/GPS del original.

- [Documentación del motor de previews](docs/PREVIEW-PIPELINE.md)
- [Pruebas de aceptación y seguridad](docs/ACCEPTANCE-TESTS.md)
- [Laboratorio local para probar previews](tools/preview-lab.html)

**Estado:** el módulo está implementado y versionado, pero todavía no está conectado al panel ni al almacenamiento privado. No subir fotografías reales de clientes hasta desplegar y probar autenticación, buckets privados, autorización de previews y revocación de enlaces.


## Prueba local desde el panel

La pestaña **Preparar fotos** permite seleccionar hasta 20 archivos JPG, PNG o WebP y generar copias marcadas en el navegador. Los originales no se modifican ni se transmiten. Es una herramienta de preparación y validación visual, no un sistema de almacenamiento ni una galería compartida. La versión de servidor debe volver a validar y procesar las imágenes antes de hacerlas visibles a clientes.
