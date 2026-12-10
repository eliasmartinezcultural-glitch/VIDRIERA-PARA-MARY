# Hoja de ruta — VIDRIERA

## Fase 0 — Prototipo de experiencia (completada como demostración)
- [x] Panel visual de fotógrafo.
- [x] Vista de cliente.
- [x] Selección de favoritas y contador.
- [x] Límite de selección en la demostración.
- [x] Creación local de galerías de demostración.
- [x] Documentación inicial del producto.\n- [x] Separar reglas de negocio de la interfaz en `src/gallery-domain.js`.\n- [x] Validar datos de sesión y límite de selección en un módulo reutilizable.\n- [x] Implementar estados locales borrador/confirmada y reversión a borrador al modificar favoritas.\n- [x] Agregar pruebas automatizadas sin dependencias externas.\n- [x] Configurar GitHub Actions para ejecutar pruebas en cambios de `main` y pull requests.\n- [x] Incorporar cierre y reapertura de galerías en el panel local.\n- [x] Incorporar archivo/restauración y duplicación sin heredar favoritas.\n- [x] Incorporar exportación e importación validada de respaldos locales.

**Límite:** el prototipo no carga fotos a un servidor, no genera enlaces reales ni sincroniza selecciones.

## Fase 1 — Validación con Mary y otros fotógrafos
- [ ] Entrevistar al menos 5 fotógrafos.
- [ ] Observar el flujo real de entrega y selección.
- [ ] Probar la interfaz con Mary desde un celular.
- [ ] Confirmar cantidad de fotos por galería, tamaños habituales y calidad necesaria para previsualizar.
- [ ] Acordar el flujo de privacidad, consentimiento y eliminación.
- [ ] Validar que el cliente puede elegir sin asistencia.

## Fase 2 — Preparación del backend (documentada; aún no desplegada)
- [x] Definir Supabase como candidato recomendado para un primer piloto.
- [x] Diseñar esquema SQL con Row Level Security.
- [x] Definir buckets privados separados para originales y previews.
- [x] Definir contrato de API y operaciones de servidor.
- [x] Definir proceso de marca de agua y eliminación EXIF/GPS.
- [x] Implementar módulo de navegador para generar previews reducidas, marcadas y recomprimidas.
- [x] Integrar la preparación local de previews en el panel de trabajo de Mary (sin subida remota).
- [x] Documentar parámetros y pruebas de aceptación de la pipeline.
- [ ] Crear proyecto Supabase con autorización del propietario.\n- [ ] Portar reglas de `src/gallery-domain.js` a validaciones de servidor y pruebas de integración.
- [ ] Revisar y ejecutar SQL en proyecto nuevo.
- [ ] Crear buckets privados y aplicar políticas.
- [ ] Desplegar y probar Edge Functions.
- [ ] Configurar frontend con URL y clave publicable.
- [ ] Verificar que ninguna clave de servicio llegue al navegador.

## Fase 3 — MVP funcional para Mary
- [ ] Inicio de sesión privado para fotógrafa.
- [ ] Crear, editar, cerrar y archivar galerías.
- [ ] Conectar el módulo validado del servidor al flujo real de carga de Mary.
- [ ] Subir múltiples fotografías con progreso y manejo de errores.
- [ ] Mantener originales privados.
- [ ] Procesar previews reducidas, marcadas y sin EXIF/GPS.
- [ ] Generar enlace privado aleatorio.
- [ ] Permitir vencimiento y revocación.
- [ ] Vista de cliente sin registro, por enlace.
- [ ] Selección con límite validado en servidor.
- [ ] Confirmación versionada y fecha/hora.
- [ ] Panel de Mary con lista recibida y exportación CSV.

## Fase 4 — Piloto cerrado y seguridad
- [ ] Pruebas con dos fotógrafos/usuarios distintos.
- [ ] Verificar aislamiento total entre galerías.
- [ ] Verificar que cliente no obtiene originales ni acceso al bucket.
- [ ] Probar enlace vencido y revocado.
- [ ] Probar carga grande, conexión lenta y reintentos.
- [ ] Probar en celulares Android de gama media y baja.
- [ ] Definir privacidad, consentimiento, retención y borrado.
- [ ] Hacer piloto con material de prueba antes de fotos de clientes.

## Fase 5 — Evaluación comercial
- [ ] Medir tiempo que ahorra por sesión.
- [ ] Medir porcentaje de clientes que completan selección sin ayuda.
- [ ] Registrar errores y re-trabajo evitado.
- [ ] Calcular costo de almacenamiento y transferencia.
- [ ] Entrevistar usuarios sobre continuidad y disposición a pagar.
- [ ] Definir precios solo con costos y validación reales.

## Métricas
- Tiempo desde envío del enlace hasta confirmación.
- Porcentaje de selecciones completadas sin ayuda.
- Cantidad de selecciones corregidas o reabiertas.
- Tiempo para identificar originales seleccionados.
- Errores de carga y acceso.
- Almacenamiento y transferencia por galería.
- Costo mensual real del servicio.

## Regla de alcance
VIDRIERA resuelve: **subir → mostrar → elegir → confirmar → recibir selección**.

No sumar pagos, tienda, impresión, CRM, contratos, edición ni entrega de originales hasta que el flujo principal esté probado y sea útil.


## Fase 0.5 — Revisión profesional de producto y experiencia
- [x] Auditar el prototipo, reglas, modelo de datos, pipeline y seguridad prevista.
- [x] Definir alcance competitivo centrado en proofing fotográfico.
- [x] Especificar la experiencia simplificada del fotógrafo.
- [x] Especificar la experiencia simplificada del cliente.
- [x] Documentar requisitos de privacidad, retención y seguridad.
- [x] Separar estado operativo de galería y estado de selección en dominio y frontend; migrar estados locales antiguos.
- [ ] Rediseñar el panel y la galería cliente según la especificación UX.
- [ ] Validar tareas con Mary y otros fotógrafos antes de congelar el diseño.

## Próxima prioridad técnica
La siguiente implementación debe resolver primero el modelo de estados y la exportación útil de selecciones. Después se implementará la experiencia visual rediseñada. El backend real requiere un proyecto Supabase creado y autorizado por el propietario; no se debe simular como si estuviera conectado.


## Fase 0.6 — Dirección de arte multidispositivo
- [x] Definir estética editorial fotográfica cálida y accesible.
- [x] Separar la nueva capa visual en una hoja de estilos mantenible.
- [x] Ajustar grillas, navegación, formularios y controles para móvil/tablet/escritorio.
- [x] Incorporar movimiento reducido y foco visible.
- [ ] Validar visualmente en dispositivos físicos y navegadores reales.
- [ ] Medir rendimiento y accesibilidad automatizada.
- [ ] Ajustar a partir de pruebas con fotógrafos y clientes.


## Fase 0.7 — Simplificación de uso y créditos
- [x] Reducir navegación del fotógrafo a Sesiones, Preparar fotos y Ayuda.
- [x] Priorizar una sola acción principal por tarjeta de sesión.
- [x] Agrupar acciones administrativas poco frecuentes.
- [x] Separar visualmente la experiencia del cliente del panel del fotógrafo.
- [x] Reducir la vista cliente a instrucción, fotografías, contador y confirmación.
- [x] Añadir confirmación explícita antes de guardar la selección local.
- [x] Mostrar créditos de diseño, producto y desarrollo en la interfaz.
- [ ] Probar todos los recorridos con teclado, móvil y escritorio.
- [ ] Conectar las acciones a backend real, enlaces privados y sincronización.
