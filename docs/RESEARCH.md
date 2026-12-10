# Investigación de producto — galerías de prueba fotográfica

Fecha de revisión: 9 de diciembre de 2026.

Esta investigación sirve para orientar funciones y flujos; no constituye una auditoría independiente de seguridad ni prueba de resultados financieros de los proveedores.

## Hallazgos comparativos

### Pixieset — Client Gallery / Proofing
Documentación oficial:
- [Using favorite lists for client proofing](https://help.pixieset.com/hc/en-us/articles/115003733131-Using-favorite-lists-for-client-proofing)
- [Pixieset and Proofing](https://help.pixieset.com/hc/en-us/articles/115003797011-Pixieset-and-Proofing)

Funciones documentadas:
- Listas de favoritas.
- Múltiples listas y notas por fotografía.
- Confirmación de la selección.
- Actividad de favoritas visible al fotógrafo.
- Listas preconfiguradas con límites de selección.
- Exportación o copia de nombres de archivo desde la actividad.

**Aprendizaje para VIDRIERA:** el contador de selección, el límite y la confirmación son funciones centrales, no adornos. La exportación de nombres de archivo conecta la selección web con Lightroom u otro flujo local del fotógrafo.

### ShootProof — seguridad de galerías
Documentación oficial:
- [Client Gallery Security Best Practices](https://help.shootproof.com/hc/en-us/articles/1500008380182-Client-Gallery-Security-Best-Practices)
- [Soft Proofing: Cut Your Editing Time in Half](https://www.shootproof.com/blog/soft-proofing-editing/)

Funciones y prácticas documentadas:
- Galerías privadas accesibles mediante URL directa.
- Protección por contraseña.
- Solicitud de email para registrar visitantes.
- Informes de visitantes.
- Controles de permisos de descarga.
- Autenticación de dos factores para cuentas de fotógrafos.
- Flujo de soft proofing: el cliente elige las imágenes que el fotógrafo editará completamente.

**Aprendizaje para VIDRIERA:** la privacidad es una combinación de acceso privado, contraseña, identidad y seguimiento; no un simple botón de desactivar descarga.

### Pic-Time
Producto de referencia para estudiar en una siguiente ronda:
- [Pic-Time](https://www.pic-time.com/)

**Pendiente de investigación específica:** documentación de proofing, selección, marcas de agua, permisos y experiencias de fotógrafos. No atribuir funciones sin validar la documentación vigente.

## Caso de flujo profesional documentado

El artículo de ShootProof presenta la experiencia de la fotógrafa Stefanie Cole:
- Realiza una selección inicial de imágenes.
- Aplica ajustes preliminares cuando hacen falta.
- Publica pruebas con marca de agua y descarga desactivada.
- El cliente elige sus favoritas.
- La fotógrafa realiza edición completa sobre las elegidas.
- Luego comparte la galería final por su propio flujo.

La profesional describe ahorro de tiempo y mayor control del proceso. Es un testimonio publicado por un proveedor comercial; debe tratarse como experiencia individual, no como estadística independiente ni garantía de resultados.

## Conclusiones aplicables

1. El flujo de preselección ya es una práctica comercial consolidada.
2. La selección limitada resuelve un problema operativo concreto: paquetes que incluyen cierta cantidad de fotos editadas.
3. El cliente necesita una experiencia sencilla, especialmente desde celular.
4. El fotógrafo necesita recibir identificadores estables de archivos, no solo miniaturas o capturas.
5. Privacidad y protección son capas complementarias.
6. Ningún sistema web debe prometer bloqueo absoluto de capturas.

## Diferenciación de VIDRIERA

VIDRIERA no intentará ser una suite de estudio, tienda, impresora, sistema de contratos o entrega final. Su alcance inicial será deliberadamente estrecho:

**mostrar → seleccionar → confirmar → devolver al fotógrafo.**


## Comparación ampliada — 9 de diciembre de 2026

### Pic-Time, Aftershoot, Picflow y otras referencias
La comparación sectorial más reciente consultada distingue claramente galerías de entrega, galerías de selección previa, revisión creativa de equipos y suites de estudio. No todas resuelven el mismo trabajo.

- **Pic-Time:** referencia de presentación editorial y ventas/automatizaciones de impresión; sus funciones de proofing varían por plan.
- **Aftershoot Galleries:** referencia de conexión entre selección/culling y galerías, con búsqueda y herramientas de selección avanzadas según oferta.
- **Picflow / Picdrop:** referencias de revisión creativa, anotaciones, etiquetas y aprobación para equipos o clientes profesionales.
- **ShootProof:** referencia de galerías y herramientas de negocio, con controles de acceso y proofing.
- **Pixieset:** referencia de experiencia de galería generalista y listas de favoritas con exportación.

Fuentes comparativas consultadas:
- https://aftershoot.com/blog/best-client-gallery-photographers/
- https://aftershoot.com/blog/best-online-proofing-galleries/
- https://gobopress.com/stories/photo-proofing-apps-compared/
- https://www.framesora.com/resources/pixieset-vs-pic-time-vs-shootproof/

Estas comparaciones son publicaciones editoriales o de proveedores, no estudios independientes. Se usan para identificar patrones funcionales; no se toman sus precios ni rankings como verdades universales.

### Patrones que VIDRIERA debe adoptar
1. Favoritas fáciles de marcar y desmarcar.
2. Límites por paquete o sesión.
3. Notas asociadas a imágenes.
4. Confirmación explícita.
5. Historial/actividad visible para el fotógrafo.
6. Exportación de nombres de archivo e identificadores.
7. Acceso privado y control de descarga.
8. Experiencia móvil sin necesidad de instalar una app.
9. Reemplazo/actualización de pruebas sin perder la trazabilidad de selección, cuando ese flujo se incorpore.

### Qué no copiar
No replicar tiendas, laboratorios de impresión, campañas automatizadas, contratos, CRM, búsqueda facial ni herramientas de edición en el MVP. Son áreas que aumentan costos y complejidad y no resuelven el problema inicial de Mary.

### Conclusión competitiva
La oportunidad de VIDRIERA no es tener más funciones que las plataformas grandes. Es ofrecer una herramienta enfocada, rápida y comprensible para el fotógrafo independiente, con un cliente que pueda elegir sin asistencia y con resultados que se integren fácilmente al trabajo de edición.
