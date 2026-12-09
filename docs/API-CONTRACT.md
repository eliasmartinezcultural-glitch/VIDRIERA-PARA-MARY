# VIDRIERA · Contrato de API del MVP

Este documento define el comportamiento esperado del backend. No significa que las funciones estén desplegadas. Todas las operaciones de cliente pasan por Edge Functions; nunca se concede acceso anónimo directo a tablas ni buckets.

## Reglas generales

- Base URL: Supabase Edge Functions.
- Fotógrafo: JWT de Supabase Auth.
- Cliente: token aleatorio de alta entropía incluido en el enlace privado.
- Guardar en base de datos solo el hash del token, nunca el token original.
- No incluir service-role key en frontend.
- Respuestas JSON sin rutas de originales ni secretos.
- Validar permisos, estado, expiración y límites en servidor.
- Aplicar rate limiting y respuestas de error que no revelen si una galería existe.

## Endpoints previstos

### Photographer (JWT requerido)

**Regla de procesamiento:** la preview creada en el navegador es una ayuda de previsualización, no una fuente confiable. El backend debe validar el archivo original, generar o verificar la copia marcada bajo control del servidor y nunca confiar en rutas, MIME declarados o previews enviadas por el cliente sin validación.

| Método | Ruta | Función |
|---|---|---|
| POST | `/gallery-create` | Crear galería con título, cliente, límite y vencimiento. |
| POST | `/photo-upload-authorize` | Validar propietario, galería, MIME y tamaño; devolver permiso de carga restringido para originals. |
| POST | `/photo-process` | Crear preview reducida, marca de agua rasterizada y eliminar EXIF/GPS. |
| POST | `/gallery-share` | Crear token aleatorio y devolver el enlace una sola vez. |
| POST | `/gallery-revoke` | Revocar un acceso y bloquearlo de inmediato. |
| GET | `/gallery-results` | Ver estado, fotos y selección recibida. |
| POST | `/gallery-close` | Cerrar la galería al cliente. |

### Client (token privado requerido)

| Método | Ruta | Función |
|---|---|---|
| GET | `/client-gallery` | Validar token y devolver título, contador, límite y lista de IDs/miniaturas autorizadas. |
| GET | `/client-preview/:photoId` | Validar token y entregar bytes de la preview marcada, nunca el original. |
| PUT | `/client-selection` | Guardar la selección temporal, validando pertenencia de fotos a la galería y el límite. |
| POST | `/client-confirm` | Confirmar y versionar la selección, registrar fecha. |

## Reglas obligatorias

1. Un token debe ser aleatorio, largo, no secuencial, almacenado como hash y revocable.
2. El cliente solo ve una galería asociada al token.
3. El token no habilita acceso a otros álbumes.
4. El límite se verifica en servidor, aunque el navegador también lo muestre.
5. Las fotos seleccionadas deben pertenecer a la galería.
6. La confirmación crea una versión inmutable; los cambios posteriores requieren reapertura o nueva versión.
7. La función de preview comprueba estado y vencimiento en cada solicitud.
8. Los originales nunca se devuelven al cliente ni se incluyen en JSON.
9. Las previews llevan marca de agua aplicada sobre los píxeles en el servidor.
10. La respuesta debe usar `Cache-Control: private, no-store` para evitar almacenamiento compartido no deseado. Esto no impide capturas ni copias locales.

## Códigos de error sugeridos

- `401`: sesión/token ausente o inválido.
- `403`: acceso revocado o no autorizado.
- `404`: recurso no disponible, sin confirmar si existe.
- `410`: galería vencida o cerrada.
- `413`: archivo demasiado grande.
- `415`: formato no permitido.
- `422`: selección inválida o límite excedido.
- `429`: demasiados intentos.
- `500`: error interno genérico; detalle solo en logs seguros.

## No implementar todavía

Pagos, tienda, CRM, contratos, impresión, retoque, entrega de originales ni mensajería interna. Mantener el producto en la secuencia: subir → mostrar → elegir → confirmar.
