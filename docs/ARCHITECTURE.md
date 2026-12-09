# Arquitectura técnica — VIDRIERA

## Principio clave

GitHub Pages es adecuado para publicar el frontend estático y el prototipo. **No debe alojar originales, contraseñas, tokens secretos ni lógica de autorización.** La aplicación de producción requiere servicios del lado servidor.

## Arquitectura lógica

```text
Fotógrafo ──> Frontend web ──> API autenticada ──> Base de datos
                    │                │
Cliente ────────────┘                ├──> Storage privado: originales
                                     ├──> Procesador de imágenes
                                     ├──> Storage privado: previews
                                     └──> Registro de accesos y selecciones
```

## Componentes

### Frontend
- HTML/CSS/JavaScript o framework liviano.
- Hospedaje estático (GitHub Pages para prototipo).
- Dos experiencias: panel del fotógrafo y galería del cliente.
- No contiene secretos ni claves privadas.
- No confía en controles de interfaz como mecanismo de seguridad.

### API / backend
Responsabilidades:
- Autenticar fotógrafos.
- Autorizar cada operación según propietario y galería.
- Crear tokens de invitación aleatorios y revocables.
- Validar contraseña, vencimiento y estado de galería.
- Procesar favoritos y confirmaciones.
- Aplicar límites de selección en servidor.
- Emitir URLs temporales para previews, nunca para originales.
- Registrar eventos mínimos de acceso y cambios.

### Base de datos (modelo conceptual)

- `photographers`: id, email, display_name, created_at.
- `galleries`: id, photographer_id, title, client_label, status, selection_limit, expires_at, created_at.
- `gallery_access`: id, gallery_id, token_hash, password_hash, revoked_at, expires_at.
- `photos`: id, gallery_id, original_object_key, preview_object_key, display_order, created_at.
- `selections`: id, gallery_id, access_id, status, confirmed_at, version.
- `selection_items`: selection_id, photo_id, note, selected_at.
- `access_events`: id, gallery_id, event_type, created_at, coarse metadata with retention limits.

No guardar contraseñas en texto plano. No guardar datos de pago: no forman parte del producto.

## Seguridad de imágenes

1. Los archivos originales se almacenan en un bucket privado.
2. El cliente nunca recibe el objeto original ni una URL pública al original.
3. El servidor crea una copia de previsualización con dimensiones y compresión limitadas.
4. La marca de agua se rasteriza en el servidor sobre la preview.
5. Las previews se sirven mediante autorización o URL firmada de vida corta.
6. No se confía en CSS, bloqueo de clic derecho ni JavaScript para proteger archivos.
7. El acceso se puede revocar y las galerías vencen.
8. Se limita el tamaño, formato y frecuencia de cargas.
9. Se eliminan metadatos EXIF sensibles de las previews, especialmente GPS.
10. Se define retención y borrado de originales con el fotógrafo.

## Amenazas y límites

- Una persona autorizada puede fotografiar la pantalla con otro dispositivo.
- Puede capturar pantalla mediante herramientas del sistema o extensiones.
- Una preview puede copiarse desde memoria, caché o herramientas del navegador si se entrega al dispositivo.
- Marca de agua dinámica puede desalentar filtraciones e identificar la fuente, pero no garantiza atribución jurídica.
- Las URLs firmadas y los tokens reducen exposición, no eliminan todos los riesgos.

## Recomendación de implementación

No elegir un proveedor de backend por moda. Antes de decidir se deben comparar costo total, facilidad de operación, región de datos, políticas de privacidad, límites de almacenamiento, transformación de imágenes, backups y posibilidad de exportar datos.

## GitHub

- Rama principal: `main`.
- Prototipo estático en raíz.
- Documentación en `docs/`.
- Nunca subir fotografías reales de clientes, secretos, archivos .env ni credenciales.
- Para cambios grandes, revisar el diff y probar en una rama antes de integrarlos a main.
