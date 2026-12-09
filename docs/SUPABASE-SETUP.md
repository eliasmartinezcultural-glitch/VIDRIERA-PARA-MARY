# VIDRIERA · Decisión técnica y puesta en marcha

## Decisión recomendada para el primer piloto

Usar **Supabase** para autenticación, base de datos PostgreSQL, almacenamiento privado y funciones de servidor. Mantener GitHub Pages como alojamiento del frontend estático, si se desea.

Motivo: concentra las piezas necesarias en un solo panel y evita que Elías tenga que operar varios proveedores desde el comienzo. Es una recomendación para un piloto pequeño, no una garantía de gratuidad ni una decisión irreversible.

### Límites económicos que hay que entender

La documentación oficial consultada indica que el plan Free de Supabase incluye 1 GB de almacenamiento de archivos. Las transformaciones administradas de imágenes no están disponibles en Free; se habilitan en Pro. El plan Pro figura desde USD 25/mes y tiene cuotas incluidas distintas. Revisar siempre el precio y los límites antes de contratar:
- https://supabase.com/pricing
- https://supabase.com/docs/guides/storage/pricing
- https://supabase.com/docs/guides/platform/billing-on-supabase

Para mantener bajo el costo inicial, la primera versión puede generar la previsualización marcada en una función propia del servidor, sin depender de las transformaciones administradas. Hay que probar el procesamiento con fotos reales de tamaño grande antes de abrir el piloto.

## Arquitectura propuesta

- GitHub Pages: interfaz web.
- Supabase Auth: cuenta privada de Mary.
- Supabase Database: galerías, fotos, accesos y selecciones.
- Supabase Storage, bucket `originals`: privado, originales de Mary.
- Supabase Storage, bucket `previews`: privado, copias reducidas con marca de agua.
- Supabase Edge Functions: creación de galerías, emisión/revocación de enlaces, procesamiento, visualización autorizada y recepción de selecciones.

**Regla crítica:** el navegador del cliente no recibe rutas de originales, credenciales de servicio ni acceso directo a los buckets. La función de servidor valida el enlace y entrega únicamente la previsualización marcada.

## Preparación manual de la cuenta

1. Crear un proyecto Supabase desde https://supabase.com/dashboard.
2. Elegir una contraseña robusta y activar autenticación de dos factores en la cuenta administradora.
3. Copiar Project URL y la clave publicable (anon/publishable) para configurar el frontend.
4. No copiar nunca la `service_role` al HTML, JavaScript, GitHub ni al navegador.
5. Ejecutar `docs/DATABASE.sql` en el SQL Editor del proyecto.
6. Crear dos buckets llamados `originals` y `previews`, ambos **Private**.
7. Configurar límites de archivo y MIME permitidos.
8. Instalar políticas de Storage según `docs/STORAGE-SECURITY.md`.
9. Desplegar las funciones de servidor descritas en `docs/API-CONTRACT.md`.
10. Probar con fotos de prueba, enlaces revocados y usuarios separados antes de subir imágenes de clientes.

## Lo que Mary verá

### Panel privado
- Iniciar sesión.
- Botón grande “Crear galería”.
- Título y nombre de cliente.
- Seleccionar o arrastrar muchas fotos.
- Ver miniaturas y progreso de carga.
- Elegir máximo de fotos que puede seleccionar el cliente.
- Publicar y copiar enlace privado.
- Ver quién seleccionó qué fotos.
- Cerrar o revocar el enlace.

### Pantalla del cliente
- Abrir enlace desde WhatsApp o navegador.
- Ver solamente previews marcadas.
- Elegir y desmarcar favoritas.
- Ver contador y límite.
- Confirmar selección.
- No crear una cuenta ni instalar una aplicación en la primera versión.

## Protección realista

La aplicación puede:
- Mantener originales fuera del alcance del cliente.
- Servir previews reducidas, comprimidas y con marca de agua permanente.
- Requerir un enlace aleatorio y opcionalmente un PIN.
- Limitar intentos y vencer o revocar el acceso.
- Registrar confirmaciones y accesos mínimos.

No puede garantizar:
- Que nadie haga captura de pantalla.
- Que nadie fotografíe la pantalla con otro celular.
- Que una persona autorizada no copie la previsualización que recibió.

Desactivar clic derecho, ocultar el botón de descarga o bloquear teclas no es seguridad. No se implementarán como promesa de protección.

## Condiciones antes de usar con clientes reales

- Probar políticas RLS con dos cuentas distintas.
- Confirmar que un fotógrafo no puede ver galerías de otro.
- Confirmar que el cliente no puede consultar la base de datos ni los buckets.
- Confirmar que un enlace revocado deja de entregar previews.
- Confirmar que el original no aparece en la respuesta de ninguna función.
- Definir política de privacidad, consentimiento, retención y eliminación.
- Probar carga móvil con conexión lenta y archivos grandes.

No cargar fotos de clientes hasta completar estas pruebas.
