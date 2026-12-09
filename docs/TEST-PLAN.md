# Plan de pruebas — VIDRIERA

## Prototipo actual (manual)

- [ ] Abrir en Chrome, Firefox y Edge.
- [ ] Comprobar ancho móvil (360 px), tablet y escritorio.
- [ ] Cambiar entre Mis galerías, Vista del cliente y Cómo funciona.
- [ ] Abrir cada galería de demostración.
- [ ] Marcar y desmarcar favoritas.
- [ ] Confirmar que el contador cambia.
- [ ] Intentar superar el límite y verificar que se informa al usuario.
- [ ] Limpiar selección.
- [ ] Abrir el formulario de nueva galería.
- [ ] Validar campos obligatorios.
- [ ] Crear galería y comprobar que aparece en el listado.
- [ ] Confirmar que la interfaz explica que es una demostración.

## Backend futuro (pruebas obligatorias antes de piloto)

- [ ] Usuario A no puede consultar galerías del usuario B.
- [ ] Cliente no puede consultar galerías distintas a su token.
- [ ] Cliente no puede acceder a originales mediante URL, API, caché o enumeración de IDs.
- [ ] Token revocado deja de autorizar inmediatamente.
- [ ] Galería vencida no permite ver ni seleccionar.
- [ ] El servidor rechaza selecciones por encima del límite aunque se manipule el frontend.
- [ ] Confirmación guarda versión inmutable de la lista.
- [ ] Contraseñas y tokens no se almacenan en texto plano.
- [ ] Archivos con formatos, tamaño o contenido no permitidos son rechazados.
- [ ] Las previews no contienen GPS ni metadatos EXIF innecesarios.
- [ ] Se prueban límites de carga y protección contra abuso.
- [ ] Se documentan backup, retención y borrado.
