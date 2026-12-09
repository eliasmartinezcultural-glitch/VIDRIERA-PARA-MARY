# Arquitectura técnica — VIDRIERA

## Principio clave

GitHub Pages publica únicamente el frontend estático y el prototipo. No aloja originales, contraseñas, tokens secretos ni lógica de autorización. La versión real requiere backend.

## Decisión inicial recomendada

Para un piloto simple se propone Supabase:
- Auth para la cuenta privada de Mary.
- PostgreSQL para galerías, fotos, accesos y selecciones.
- Storage privado para originales y previews.
- Edge Functions para autorización, procesamiento y acceso del cliente.

Es una elección provisional por simplicidad operativa, no un compromiso irreversible. Revisar costos y límites antes de cargar material real. Ver `docs/SUPABASE-SETUP.md`.

## Arquitectura lógica

```text
Mary (fotógrafa)
   │ sesión autenticada
   ▼
Frontend estático ───────> Supabase Auth
   │                         │
   ├──> API / Edge Functions ├──> PostgreSQL + RLS
   │                         ├──> Storage privado: originals
   │                         └──> Storage privado: previews
   │
Cliente ── enlace/token ──> Edge Functions
                              │ valida token, estado y vencimiento
                              ├──> devuelve previews marcadas
                              └──> guarda selección y confirmación
```

## Roles y permisos

### Fotógrafa
- Autenticación obligatoria.
- Puede administrar exclusivamente sus galerías.
- Puede cargar y consultar originales propios.
- Puede generar, vencer y revocar enlaces.
- Consulta las selecciones recibidas.

### Cliente
- Accede a una única galería por token aleatorio.
- Ve solo previsualizaciones procesadas.
- No consulta tablas ni buckets directamente.
- No recibe ruta, URL ni permiso sobre originales.
- Selecciona y confirma a través de funciones de servidor.

## Datos

El esquema está en `docs/DATABASE.sql`. Incluye perfiles, galerías, accesos, fotografías, selecciones, ítems y eventos mínimos. RLS limita las operaciones del fotógrafo a sus propios registros. Las operaciones del cliente son administradas por funciones de servidor.

## Storage

- Bucket `originals`: privado, solo fotógrafo propietario y backend.
- Bucket `previews`: privado, solo backend.
- Rutas con UUID, sin datos personales.
- El servidor verifica formato, tamaño y firma real del archivo.
- La preview se reduce, comprime, orienta, limpia de EXIF/GPS y marca en píxeles.
- El cliente recibe la preview mediante una función que valida el enlace en cada solicitud.

Ver `docs/STORAGE-SECURITY.md`.

## Seguridad de enlaces

- Token aleatorio de alta entropía.
- Guardar solo hash del token.
- Vencimiento y revocación comprobados en servidor.
- Limitación de intentos.
- No revelar si una galería existe cuando el token es inválido.
- Validar límite y pertenencia de fotos en servidor.
- Confirmación versionada.

Ver `docs/API-CONTRACT.md`.

## Límites técnicos honestos

El original puede permanecer privado y nunca entregarse al cliente. Sin embargo, para mostrar una imagen, el dispositivo recibe sus píxeles. Una persona puede hacer captura de pantalla, usar herramientas técnicas o fotografiar el monitor con otro teléfono. La marca de agua y la baja resolución reducen el valor de una copia, pero no impiden toda captura.

No usar bloqueo de clic derecho o de teclas como mecanismo de seguridad.

## Reglas del repositorio

- Rama principal: `main`.
- No subir fotos reales, secretos, tokens ni archivos .env.
- GitHub Pages solo frontend.
- Revisar pruebas de aislamiento antes de cualquier piloto con clientes.
