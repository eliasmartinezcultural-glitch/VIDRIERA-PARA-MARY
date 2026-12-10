# Auditoría profesional de producto — VIDRIERA

**Fecha:** 9 de diciembre de 2026  
**Alcance:** revisión del repositorio, interfaz, dominio, pipeline de previews, modelo de datos, seguridad prevista y referentes del sector.  
**Estado:** auditoría de diseño y arquitectura; no equivale a auditoría de penetración ni a pruebas con fotógrafos reales.

## 1. Dictamen ejecutivo

VIDRIERA tiene una dirección de producto válida: resolver la etapa entre la sesión fotográfica y la edición/entrega final. La base actual incluye un panel demostrativo, una vista de cliente, selección con límite, preparación local de previews, reglas de dominio, pruebas y documentación de una arquitectura posible.

Sin embargo, todavía no es un producto de producción. No existe autenticación, persistencia remota, carga remota, almacenamiento privado, enlaces compartibles reales ni sincronización con el fotógrafo. El prototipo guarda información en el navegador y usa fotografías ilustrativas remotas. No debe recibir material privado de clientes.

**Decisión recomendada:** conservar el alcance estrecho y convertir VIDRIERA en una plataforma de *proofing* fotográfico: preparar, mostrar, seleccionar, revisar, confirmar y exportar. No convertirla inicialmente en una suite de estudio, tienda, CRM, sistema de cobros o entrega de originales.

## 2. Revisión del trabajo existente

### Fortalezas que se conservan
- Separación inicial de reglas del dominio en `src/gallery-domain.js`.
- Pruebas automáticas sin dependencias externas.
- Panel y vista cliente diferenciados.
- Interfaz adaptable a pantallas pequeñas.
- Preparación de previews con reducción, recompresión y marca de agua rasterizada.
- Documentación de la necesidad de originales privados y autorización de servidor.
- Alcance deliberadamente limitado: no vende, cobra, edita ni entrega originales.

### Debilidades y riesgos detectados
1. **Demostración confundible con producto real.** Los datos locales, fotos de muestra y confirmaciones del navegador deben estar identificados de forma inequívoca.
2. **Dos modelos de estado.** El prototipo usa `confirmed` como estado de galería, mientras que el SQL limita `galleries.status` a draft/active/closed/archived y mantiene `selections.status` por separado. Deben mantenerse separados.
3. **Selección no conectada a archivos originales.** La exportación futura debe incluir ID estable, nombre original, orden y estado, para localizar la toma en Lightroom, Capture One u otro flujo.
4. **Pipeline local no es frontera de seguridad.** El servidor debe volver a decodificar, validar, limpiar metadatos y generar la preview que se publica.
5. **Falta de estados operativos.** Carga, procesamiento, error, reintento, publicación, acceso vencido, selección en borrador, confirmada y revocada necesitan estados visibles y consistentes.
6. **Falta de pruebas de experiencia.** Las pruebas actuales cubren reglas de dominio, no uso real en móvil, lector de pantalla, carga grande ni comportamiento de red.
7. **Falta de estrategia de retención y privacidad.** Definir cuánto tiempo se conservan originales, previews, selecciones, eventos y respaldos; cómo se solicita eliminación y cómo se informa al cliente.
8. **Dependencia tecnológica todavía no validada.** Supabase es una opción candidata, no una decisión irreversible ni un backend ya configurado.

## 3. Qué necesita un fotógrafo profesional

### Flujo de trabajo prioritario
1. Crear sesión a partir de una plantilla.
2. Subir fotografías por lotes con progreso individual y global.
3. Verificar archivos, duplicados, formatos, orientación y errores.
4. Ordenar, reordenar, ocultar o retirar fotos antes de publicar.
5. Definir nombre visible, cliente, límite de elección y vencimiento.
6. Previsualizar exactamente lo que verá el cliente.
7. Publicar y copiar un enlace privado.
8. Consultar visitas y progreso de selección sin invadir la privacidad.
9. Recibir selección confirmada y notas.
10. Exportar CSV y lista simple de nombres originales/IDs para edición.
11. Reabrir la selección con nueva versión cuando corresponda.
12. Cerrar o revocar el acceso sin borrar accidentalmente los originales.

### Requisitos de calidad
- Interfaz de fotógrafo orientada a tareas, no a paneles llenos de indicadores decorativos.
- Cliente sin cuenta ni instalación en la primera versión.
- Mobile-first, navegación clara, controles grandes y accesibles.
- Guardado automático de borrador con confirmación visual de sincronización real.
- Reintentos de carga y recuperación de errores.
- Estado de cada archivo visible.
- Identificadores y nombres originales preservados para el flujo de edición.
- Exportación utilizable, no solo un contador visual.
- Accesos privados, vencibles y revocables.

## 4. Diferenciación competitiva realista

No competir por cantidad de funciones con Pixieset, Pic-Time, ShootProof o Aftershoot. Esos productos abarcan galerías, tiendas, automatizaciones, contratos, impresión, integraciones o selección avanzada según el plan.

VIDRIERA debe competir por:
- Flujo corto y comprensible.
- Puesta en marcha sencilla para fotógrafos independientes.
- Selección y confirmación sin fricción para el cliente.
- Herramientas útiles para localizar archivos y comenzar la edición.
- Transparencia sobre privacidad y protección.
- Exportación y portabilidad de datos.
- Costos operativos controlados y sin funciones innecesarias.

## 5. Decisiones de producto

### Se construye primero
- Cuenta del fotógrafo y espacio de trabajo individual.
- Galerías y carga robusta.
- Procesamiento de previews en servidor.
- Enlaces privados, vencimiento y revocación.
- Selección con límite, notas opcionales y confirmación.
- Panel de resultados.
- Exportación CSV/JSON y lista de nombres.
- Registro mínimo de actividad y estados de sincronización.

### Se posterga
- Tienda, pagos y comisiones.
- Impresión y laboratorios.
- Contratos, presupuestos y CRM.
- Entrega de archivos finales/originales.
- Reconocimiento facial.
- Aplicación móvil nativa.
- Integraciones profundas con Lightroom/Capture One.
- Equipos, roles avanzados y multiestudio.

## 6. Criterios para declarar el MVP listo

El MVP no se considera listo hasta que:
- Mary pueda entrar desde otro dispositivo y ver sus galerías.
- Una carga interrumpida pueda reintentarse sin duplicar fotos.
- Originales y previews estén en buckets privados.
- Un cliente solo pueda leer previews de la galería autorizada.
- Tokens vencidos o revocados fallen desde el servidor.
- La selección se guarde en servidor y sobreviva al cambio de dispositivo.
- El límite se valide en servidor, incluso con solicitudes manipuladas.
- Una confirmación produzca una versión inmutable y fechada.
- Mary pueda exportar una lista que coincida con los archivos originales.
- Se prueben permisos cruzados entre dos fotógrafos.
- Se pruebe el flujo en celular de gama media y conexión lenta.
- Exista una política clara de retención, eliminación y soporte.

## 7. Riesgos que no se deben ocultar

- No existe protección absoluta contra capturas de pantalla.
- Una preview mostrada puede copiarse; la defensa consiste en no exponer originales, reducir resolución, marcar previews y controlar acceso.
- Una URL privada puede reenviarse; el vencimiento, revocación, PIN opcional y limitación de intentos reducen el riesgo.
- El costo de almacenamiento y transferencia puede crecer con galerías grandes; se debe medir por fotógrafo y por GB transferido.
- La marca de agua puede perjudicar la experiencia si tapa rostros o detalles; debe probarse con distintos encuadres y densidades.
- No subir fotos reales hasta probar seguridad, backups, restauración y eliminación.

## 8. Orden de ejecución

1. Congelar el alcance y unificar el modelo de estados.
2. Rediseñar las dos experiencias: fotógrafo y cliente.
3. Validar el flujo con Mary y al menos cuatro fotógrafos más.
4. Confirmar infraestructura, costos y región de datos.
5. Implementar backend y autenticación.
6. Implementar carga y procesamiento seguro.
7. Implementar acceso privado y selección sincronizada.
8. Ejecutar pruebas funcionales, de seguridad y usabilidad.
9. Hacer piloto controlado con imágenes de prueba.
10. Autorizar fotografías reales solo después de aprobar la lista de seguridad.

## 9. Fuentes de referencia

- Pixieset — Proofing y exportación de favoritas: https://help.pixieset.com/hc/en-us/articles/115003797011-Pixieset-and-Proofing
- Pixieset — Inicio y privacidad de Client Gallery: https://help.pixieset.com/hc/en-us/articles/360058713951-Getting-started-with-Client-Gallery
- Aftershoot — Comparación de galerías para fotógrafos, actualización octubre 2026: https://aftershoot.com/blog/best-client-gallery-photographers/
- Aftershoot — Comparación de herramientas de proofing, actualización diciembre 2026: https://aftershoot.com/blog/best-online-proofing-galleries/
- ShootProof — Buenas prácticas de seguridad de galerías: https://help.shootproof.com/hc/en-us/articles/1500008380182-Client-Gallery-Security-Best-Practices

Las funciones y condiciones comerciales de proveedores cambian. Las fuentes se usan como referencia de flujos, no como garantía de disponibilidad ni como respaldo de precios.
