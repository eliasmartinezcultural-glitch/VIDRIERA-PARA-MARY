# Pruebas de aceptación — protección de imágenes

Estas pruebas son obligatorias antes de usar fotografías reales de clientes.

## A. Preparación de preview

- [ ] Solo JPG, PNG y WebP admitidos.
- [ ] Se rechazan archivos vacíos, mayores a 25 MB o superiores a 60 MP.
- [ ] La orientación de imágenes de celular se conserva.
- [ ] El lado mayor de la preview no supera 1600 px.
- [ ] La marca de agua está rasterizada en los píxeles.
- [ ] La preview se vuelve a codificar y no conserva EXIF/GPS.
- [ ] El original no se modifica ni se sustituye por la preview.

## B. Almacenamiento

- [ ] Buckets \`originals\` y \`previews\` configurados como privados.
- [ ] No hay URLs públicas permanentes.
- [ ] Un cliente no puede listar objetos ni enumerar rutas.
- [ ] Un fotógrafo no puede leer archivos de otra cuenta.
- [ ] El cliente no puede leer objetos del bucket \`originals\`.
- [ ] No se publican fotos reales en GitHub ni GitHub Pages.

## C. Enlaces y autorización

- [ ] Token de galería generado con aleatoriedad criptográfica.
- [ ] Se almacena hash del token, no el token en texto plano.
- [ ] El servidor comprueba vencimiento y revocación en cada acceso.
- [ ] Un token revocado deja de permitir nuevas consultas.
- [ ] Un token vencido no permite abrir la galería.
- [ ] Las selecciones se validan en servidor y respetan el límite.

## D. Capturas y transparencia

- [ ] La interfaz no promete impedir capturas de pantalla.
- [ ] Se explica al cliente que recibe previews marcadas.
- [ ] Se prueba que la marca permanece al guardar o capturar la preview.
- [ ] Se registra lo mínimo necesario para investigar accesos anómalos.

## E. Piloto

- [ ] Probar con imágenes ficticias, no con clientes reales.
- [ ] Probar dos cuentas de fotógrafo independientes.
- [ ] Probar un cliente autorizado y otro no autorizado.
- [ ] Probar revocación, vencimiento y selección confirmada.
- [ ] Obtener aprobación de Mary antes de cargar material real.
