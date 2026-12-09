# Hoja de ruta — VIDRIERA

## Fase 0 — Prototipo de experiencia (actual)
- [x] Definir el alcance: previsualización y selección solamente.
- [x] Panel visual de fotógrafo.
- [x] Vista de cliente.
- [x] Selección de favoritas y contador.
- [x] Límite de selección en la demostración.
- [x] Documentación de producto, arquitectura y referencias.
- [ ] Validación visual en celular y escritorio.
- [ ] Habilitar GitHub Pages y comprobar publicación.

**Límite:** esta fase no admite fotografías reales de clientes ni enlaces compartibles persistentes.

## Fase 1 — Validación con fotógrafos
- [ ] Entrevistar al menos 5 fotógrafos de distintos segmentos.
- [ ] Observar cómo preparan hoy las galerías.
- [ ] Medir cuánto tardan los clientes en elegir.
- [ ] Preguntar qué problemas ocurren con capturas, copias, enlaces compartidos y selecciones excedidas.
- [ ] Probar el prototipo con 3 fotógrafos y 5 clientes.
- [ ] Priorizar funciones según problemas observados, no supuestos.

## Fase 2 — Fundamento de backend
- [ ] Comparar proveedores de base de datos, autenticación y almacenamiento privado.
- [ ] Diseñar modelo de datos y reglas de autorización.
- [ ] Implementar registro/login de fotógrafo.
- [ ] Crear galerías privadas y tokens revocables.
- [ ] Implementar carga segura y procesamiento de previews.
- [ ] Aplicar marca de agua en servidor.
- [ ] No exponer originales ni claves en frontend.

## Fase 3 — Selección real
- [ ] Acceso de cliente por enlace y PIN/contraseña.
- [ ] Favoritos y notas opcionales.
- [ ] Límite validado en servidor.
- [ ] Confirmación y versión congelada de selección.
- [ ] Panel del fotógrafo con selección recibida.
- [ ] Exportación CSV de nombres/IDs.
- [ ] Vencimiento, revocación y archivo de galerías.

## Fase 4 — Piloto cerrado
- [ ] Pruebas de seguridad y permisos.
- [ ] Pruebas de carga con galerías grandes.
- [ ] Pruebas en celulares de gama baja y conexiones lentas.
- [ ] Política de privacidad y términos.
- [ ] Política de retención y eliminación.
- [ ] Piloto con fotógrafos reales, consentimiento y material de prueba.

## Métricas útiles
- Tiempo desde el envío del enlace hasta la confirmación.
- Porcentaje de clientes que completan la selección sin ayuda.
- Cantidad de selecciones corregidas o reabiertas.
- Errores de acceso y carga.
- Tiempo del fotógrafo desde confirmación hasta identificación de originales.
- Costo de almacenamiento y transferencia por galería.

## Regla de avance
No construir facturación, tienda, impresión, CRM ni entrega final hasta que el flujo básico de previsualización y selección funcione bien y haya sido validado con fotógrafos reales.
