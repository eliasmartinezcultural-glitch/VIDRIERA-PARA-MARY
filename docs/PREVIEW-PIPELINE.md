# Motor de previsualizaciones — VIDRIERA

## Objetivo

Preparar, antes de subir una sesión, una copia de visualización que sea claramente distinta del original: resolución limitada, compresión, marca de agua incorporada en los píxeles y sin metadatos EXIF/GPS.

El módulo \`../src/preview-pipeline.js\` realiza este trabajo en el navegador de Mary. No requiere instalar programas ni contratar un servicio de transformación de imágenes.

## Flujo propuesto

1. Mary selecciona un JPG, PNG o WebP original.
2. El navegador valida formato, tamaño y resolución.
3. Se decodifica respetando la orientación de la imagen.
4. Se crea una copia cuyo lado mayor no supera 1600 px.
5. Se dibuja una marca de agua diagonal repetida sobre los píxeles.
6. Se vuelve a codificar como JPEG de calidad aproximada 78%.
7. El módulo devuelve un Blob de preview. El original permanece como archivo separado.
8. La aplicación subirá ambos archivos a buckets privados diferentes: \`originals\` y \`previews\`.
9. El cliente recibirá autorización únicamente para consultar la preview mediante una función que verifique el token y el estado de la galería.

## Parámetros iniciales

| Parámetro | Valor |
|---|---:|
| Lado máximo | 1600 px |
| Tamaño máximo del original para procesar | 25 MB |
| Píxeles máximos | 60 megapíxeles |
| Formatos de entrada | JPG, PNG, WebP |
| Formato de salida | JPEG |
| Calidad JPEG | 0,78 |
| Marca | VIDRIERA · PREVISUALIZACIÓN |

Son valores iniciales para un piloto, no estándares universales. Deben validarse con Mary y con clientes reales antes de fijarlos.

## Por qué se procesa en el navegador de Mary

- No exige un servidor de transformación pago.
- Evita enviar la foto original a un servicio externo de edición.
- La salida del canvas se vuelve a codificar y no conserva los metadatos EXIF/GPS del archivo fuente.
- La operación puede funcionar en un navegador moderno sin instalar software.

## Límites y controles obligatorios

- Este módulo **no es un control de seguridad del almacenamiento**. El navegador del fotógrafo procesa la imagen, pero no decide quién puede verla después.
- El original nunca debe subirse a GitHub Pages, al repositorio ni a un bucket público.
- Los dos archivos deben subirse a buckets privados; el acceso a previews debe autorizarse en servidor.
- No se debe confiar en nombres, rutas, tamaños ni IDs enviados por el navegador: el servidor debe validar propiedad, galería y límites.
- La marca de agua desalienta la reutilización casual, pero puede recortarse, retocarse o fotografiarse.
- La preview puede capturarse desde la pantalla. No se debe prometer bloqueo de capturas.
- Los navegadores pueden variar en soporte y memoria. Una foto que no pueda procesarse debe producir un error claro, sin subirla como preview sin marca.

## Pruebas manuales antes del piloto

1. Procesar JPG, PNG y WebP.
2. Probar una imagen vertical con orientación EXIF.
3. Probar una imagen de más de 25 MB y verificar que se rechaza.
4. Probar una imagen de más de 60 megapíxeles y verificar que se rechaza.
5. Comparar dimensiones: el lado mayor no debe superar 1600 px.
6. Confirmar visualmente que la marca está dentro de la imagen, no como capa HTML.
7. Inspeccionar la preview exportada y comprobar que no contiene EXIF/GPS.
8. Abrir la preview en otra ventana y verificar que el original no aparece en la respuesta.
9. Probar el procesamiento en un celular Android de gama media.

## Integración siguiente

Conectar este módulo al formulario de carga del panel de Mary y a una función de autorización de subida. Esa función debe emitir rutas controladas para el usuario autenticado; luego se suben original y preview por separado a los buckets privados. La galería del cliente debe pedir previews a una función de lectura que compruebe token, vencimiento y revocación.

**Estado:** módulo de preparación implementado en el repositorio; todavía no conectado a Supabase ni probado con una cuenta real.


## Integración en el panel

La pestaña **Preparar fotos** de `index.html` permite procesar hasta 20 archivos por tanda, revisar las salidas y guardarlas individualmente. El navegador no transmite los originales ni las previews. Esta etapa no está conectada a galerías ni a Storage.
