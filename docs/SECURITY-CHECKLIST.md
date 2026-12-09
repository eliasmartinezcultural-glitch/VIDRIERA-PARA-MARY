# Lista de seguridad y privacidad

Esta lista es una condición de salida a piloto, no una certificación.

## Datos e imágenes
- [ ] Repositorio público contiene solo código, documentación y recursos de demostración.
- [ ] Ninguna foto real de clientes se sube al repositorio.
- [ ] Originales almacenados en bucket privado.
- [x] Módulo de preparación de previews en navegador de fotógrafo (aún no integrado).
- [ ] Definir y probar validación del lado servidor para toda carga.
- [x] Marca de agua rasterizada en el módulo de preview (aún no integrado).
- [ ] Metadatos EXIF/GPS eliminados de previews.
- [ ] URLs firmadas con expiración breve.
- [ ] No hay enlaces públicos permanentes a originales.

## Acceso
- [ ] Autenticación robusta para fotógrafos.
- [ ] Autorización por propietario en cada operación.
- [ ] Tokens de cliente aleatorios, almacenados como hash y revocables.
- [ ] PIN/contraseña opcional con hash fuerte y límite de intentos.
- [ ] Protección frente a enumeración de galerías.
- [ ] Límites de tasa y tamaño de carga.
- [ ] Cabeceras de seguridad y política CORS restringida.

## Producto y transparencia
- [ ] Mensaje claro de que la protección no impide todas las capturas.
- [ ] Política de privacidad y términos antes del piloto.
- [ ] Definir quién es responsable del contenido cargado y su licitud.
- [ ] Definir retención y eliminación de archivos.
- [ ] Registrar solo eventos necesarios y limitar su retención.
- [ ] No recolectar datos personales innecesarios.

## Operación
- [ ] Secretos solo en variables del servidor.
- [ ] Backups y procedimiento de restauración probados.
- [ ] Monitoreo de errores sin filtrar datos personales.
- [ ] Procedimiento para revocar enlaces comprometidos.
- [ ] Pruebas de autorización y revisión independiente antes de producción.
