# Revisión de seguridad y privacidad — VIDRIERA

**Estado:** requisitos y riesgos identificados. No es una certificación ni una auditoría de penetración.

## 1. Activos que deben protegerse
- Archivos originales.
- Previews no publicadas.
- Datos personales de fotógrafos y clientes.
- Enlaces de acceso y sus tokens.
- Selecciones, comentarios y registros.
- Credenciales de autenticación y secretos de servidor.

## 2. Modelo de amenazas
Considerar:
- Enlace reenviado a otra persona.
- Token filtrado en historial, logs, analítica o referer.
- Cliente que intenta acceder a otra galería cambiando IDs.
- Fotógrafo que intenta consultar datos de otra cuenta.
- Archivo disfrazado con extensión o MIME falso.
- Imagen malformada o de dimensiones extremas.
- Carga interrumpida, duplicada o repetida.
- Solicitudes automatizadas y fuerza bruta contra PIN/token.
- Preview o URL de almacenamiento expuesta accidentalmente.
- Error de configuración de CORS, RLS o buckets.
- Eliminación accidental y pérdida de datos.

## 3. Reglas obligatorias
1. Buckets privados; nunca publicar originales.
2. No enviar claves service-role al navegador.
3. Toda operación del cliente pasa por servidor.
4. Tokens aleatorios de alta entropía; almacenar solo hash.
5. Vencimiento y revocación comprobados en cada acceso.
6. Evitar que tokens aparezcan en analytics, logs o referers; canjear el token inicial por una sesión de acceso acotada cuando sea posible.
7. Limitar intentos y aplicar rate limiting.
8. No revelar si una galería existe cuando el token no es válido.
9. Verificar pertenencia de cada foto a la galería en el servidor.
10. Validar selección y límite en una transacción.
11. Confirmaciones versionadas y con fecha.
12. No confiar en MIME ni extensión: inspeccionar contenido real y decodificar.
13. Limitar bytes, dimensiones, megapíxeles y formatos.
14. Reprocesar previews en servidor y eliminar EXIF/GPS.
15. Entregar solo previews autorizadas, idealmente con URLs firmadas de vida corta o proxy controlado.
16. No indexar galerías privadas; añadir políticas y cabeceras apropiadas.
17. Mantener logs sin secretos ni datos personales innecesarios.
18. Probar aislamiento entre fotógrafos distintos.

## 4. Capturas y marca de agua
No existe un método web fiable que impida todas las capturas. Desactivar clic derecho, teclas, selección o impresión no es una medida de seguridad.

La protección real consiste en:
- nunca entregar el original en el flujo de selección;
- mostrar preview de resolución limitada;
- marca de agua integrada en los píxeles;
- acceso autenticado/privado, vencible y revocable;
- registrar eventos mínimos;
- informar al fotógrafo y cliente con honestidad.

## 5. Pipeline de imágenes de producción
El navegador puede ayudar a preparar una preview, pero no debe ser autoridad de seguridad. En el servidor:
- validar tamaño de archivo y firma real;
- decodificar con biblioteca mantenida;
- aplicar orientación EXIF;
- limitar dimensiones/megapíxeles;
- convertir a formato de salida controlado;
- eliminar metadatos;
- aplicar marca de agua;
- generar miniaturas y tamaños responsivos;
- almacenar originales y previews en buckets separados;
- registrar hash, dimensiones, tamaño, estado y ruta interna;
- limpiar archivos parciales si falla el procesamiento.

No decidir una biblioteca o runtime sin probar límites, memoria, tiempo de ejecución y formatos reales del entorno elegido.

## 6. Datos y retención
Antes del piloto, definir y comunicar:
- quién es responsable del material;
- finalidad de la galería;
- cuánto dura el enlace;
- cuánto se conservan originales, previews y selecciones;
- qué ocurre al cerrar o eliminar una galería;
- cómo solicitar eliminación;
- cómo se exportan los datos;
- qué proveedor procesa y almacena los archivos;
- en qué región se alojan;
- cómo se respaldan y restauran.

No borrar originales automáticamente al vencer un enlace en la primera versión.

## 7. Pruebas de seguridad de salida
- Fotógrafo A no puede consultar ni modificar galerías de B.
- Cliente A no puede abrir galería B cambiando IDs.
- Token revocado falla inmediatamente.
- Token vencido falla incluso con URL antigua.
- Original no accesible desde el navegador del cliente.
- Preview no disponible sin autorización.
- Archivo falso, enorme o malformado es rechazado.
- Selección fuera del límite es rechazada en servidor.
- Dos confirmaciones simultáneas no generan estado inconsistente.
- Reintento de carga no duplica fotos.
- Eliminación y restauración respetan la política definida.
- Secretos no aparecen en JS, repositorio, logs ni respuestas de error.

## 8. Regla de lanzamiento
No cargar fotografías reales de clientes hasta que todos los controles críticos estén implementados y probados. Una marca de agua o un enlace difícil de adivinar no sustituyen autorización de servidor.
