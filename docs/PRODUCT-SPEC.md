# Especificación del producto — VIDRIERA

## 1. Definición

VIDRIERA es una herramienta de previsualización y selección fotográfica. Es la etapa intermedia entre la sesión fotográfica y la entrega final.

**Promesa:** el fotógrafo puede mostrar una selección de imágenes de forma ordenada y protegida; el cliente puede revisarlas y devolver sus elecciones.

## 2. Lo que sí hace

- Crear una galería por sesión o cliente.
- Cargar imágenes de muestra.
- Preparar versiones de previsualización.
- Aplicar marca de agua.
- Compartir acceso privado.
- Permitir favoritos y notas opcionales.
- Definir un máximo de selecciones.
- Mostrar el contador de selecciones.
- Permitir al cliente confirmar su lista.
- Entregar al fotógrafo la lista de nombres/identificadores seleccionados.
- Permitir al fotógrafo cerrar o vencer una galería.

## 3. Lo que deliberadamente NO hace

- No vende ni cotiza fotografías.
- No cobra ni integra pasarelas de pago en el alcance inicial.
- No entrega archivos finales ni originales.
- No realiza edición o retoque.
- No administra contratos ni disputas comerciales.
- No promete impedir toda captura de pantalla.
- No reemplaza la comunicación entre fotógrafo y cliente.

## 4. Usuarios y permisos

### Fotógrafo
- Crea y administra sus galerías.
- Carga originales (que quedan privados).
- Configura título, cliente, límite y vencimiento.
- Consulta selección y notas.
- Puede reabrir, cerrar o archivar una galería.
- Es el único que conserva acceso a originales.

### Cliente
- Accede a una galería concreta.
- Ve solo previsualizaciones.
- Marca o desmarca favoritas.
- Puede agregar una nota si está habilitado.
- Ve el límite y el total seleccionado.
- Confirma la selección.
- No puede navegar a otras galerías ni acceder a originales.

## 5. Flujo principal

1. Fotógrafo crea una galería.
2. El sistema almacena originales en un bucket privado.
3. El servidor genera previews reducidos y marcados.
4. Fotógrafo comparte URL única y, opcionalmente, contraseña.
5. Cliente revisa imágenes.
6. Cliente selecciona hasta el límite configurado.
7. Cliente confirma.
8. El sistema congela una versión de la selección y registra fecha/hora.
9. Fotógrafo recibe aviso y exporta los identificadores/nombres.
10. Fotógrafo continúa la edición, cobro y entrega fuera de VIDRIERA.

## 6. Reglas de negocio

- Una selección no puede superar el límite configurado.
- El límite debe validarse en servidor, no solamente en JavaScript.
- Una confirmación debe registrar una instantánea de la selección y su fecha.
- Si el cliente cambia una selección después de confirmar, el sistema debe crear una nueva versión o exigir reapertura por parte del fotógrafo.
- No debe existir ningún endpoint público que entregue el archivo original.
- La URL difícil de adivinar no sustituye una contraseña cuando la sensibilidad de las fotos lo requiere.
- El fotógrafo debe poder revocar el acceso.
- La expiración bloquea el acceso del cliente, pero no debe borrar originales automáticamente en la primera versión.

## 7. Requisitos de experiencia

- Mobile-first.
- Sin instalación.
- Acceso simple por enlace.
- Texto legible y botones amplios.
- Galería visual con carga progresiva.
- Estado de selección visible.
- Mensajes claros ante límites y errores.
- Navegación por teclado y etiquetas accesibles.
- No exigir crear una cuenta al cliente en la primera versión, si el modelo de seguridad permite un enlace/token de acceso seguro.

## 8. Criterios de aceptación del MVP

- Un fotógrafo puede iniciar sesión de forma segura.
- Puede crear, editar, cerrar y eliminar una galería (con confirmación y política de retención).
- Puede cargar fotos y ver el progreso.
- Los originales no son accesibles mediante URL pública.
- El cliente no ve fotografías sin autorización.
- El cliente puede seleccionar y confirmar.
- El sistema rechaza una selección que excede el límite, incluso si se manipula el navegador.
- El fotógrafo puede consultar la selección y exportar nombres.
- Un acceso revocado o vencido deja de funcionar.
- Los errores y estados de carga son comprensibles en celular.


## 9. Modelo de estados (criterio definitivo)

Mantener separados los estados de la galería, del procesamiento de fotografías y de la selección:

### Galería
- `draft`: preparación privada, no compartible.
- `active`: publicada y accesible mediante un permiso vigente.
- `closed`: cerrada por el fotógrafo; el acceso del cliente queda bloqueado.
- `archived`: fuera de la operación habitual; restauración solo por el fotógrafo.

### Fotografía
- `queued`: esperando carga.
- `uploading`: en transferencia.
- `processing`: validación y generación de previews.
- `ready`: disponible para la galería.
- `failed`: requiere reintento o eliminación.

### Selección
- `draft`: cliente puede modificar favoritas.
- `confirmed`: selección enviada y versionada.
- `reopened`: estado operativo derivado; se crea una nueva versión editable, sin borrar la confirmación anterior.

La confirmación **no** debe ser un estado de la galería. Una galería puede estar activa y tener una selección confirmada. El esquema SQL, el dominio y la interfaz deben respetar esta separación.

## 10. Alcance de experiencia actualizado

La navegación y los flujos se rigen por [PHOTOGRAPHER-UX-SPEC.md](PHOTOGRAPHER-UX-SPEC.md). Los riesgos y controles se rigen por [SECURITY-REVIEW-2026.md](SECURITY-REVIEW-2026.md). La auditoría general está en [PROFESSIONAL-PRODUCT-AUDIT.md](PROFESSIONAL-PRODUCT-AUDIT.md).
