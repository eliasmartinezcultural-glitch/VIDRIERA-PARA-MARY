# Especificación de experiencia — fotógrafo y cliente

## Principio

**La complejidad vive en el sistema; las personas ven pocas decisiones claras.**

La plataforma tiene dos experiencias distintas, conectadas por una misma galería. No se debe mostrar al cliente el panel de administración ni pedirle que entienda términos técnicos.

## A. Experiencia del fotógrafo

### Navegación principal
Mantener solo cuatro destinos:
1. **Sesiones** — todas las galerías y su estado.
2. **Preparar fotos** — carga, orden y revisión previa a publicar.
3. **Selecciones** — respuestas recibidas y pendientes.
4. **Cuenta** — perfil, marca, privacidad y preferencias.

No agregar más secciones hasta que el flujo principal esté probado.

### Pantalla inicial: Sesiones
Prioridad visual:
- Acción primaria: **Nueva sesión**.
- Lista de sesiones recientes.
- Estado expresado con palabras: Borrador, Preparando, Esperando selección, Selección recibida, Cerrada.
- Nombre de sesión y cliente.
- Cantidad de fotos.
- Selección recibida / límite, cuando aplique.
- Fecha de vencimiento, si está configurada.
- Acciones secundarias en menú contextual.

Evitar indicadores globales sin acción, gráficos decorativos y tarjetas redundantes.

### Crear sesión
Formulario corto:
- Nombre de la sesión (obligatorio).
- Nombre o referencia del cliente (opcional si el fotógrafo prefiere).
- Cantidad de fotos que puede elegir (opcional; cero significa sin límite).
- Vencimiento (opcional).
- Nota/instrucción para el cliente (opcional).

Crear primero el borrador. No pedir marca, colores, contraseña, email y otras decisiones en el primer paso.

### Preparar fotos
La carga debe soportar:
- Selección múltiple y arrastrar/soltar en escritorio.
- Selector de archivos nativo en móvil.
- Progreso total y por archivo.
- Pausa/reintento cuando la infraestructura lo permita.
- Cancelación segura.
- Detección de duplicados por hash en servidor.
- Estados: En cola, Subiendo, Procesando, Lista, Error, Reintentar.
- Conteo y tamaño total antes de subir.
- Aviso por formato o tamaño no admitido.
- Reordenar por arrastre y orden por nombre/fecha.
- Selección de portada.
- Eliminar de la galería con confirmación.
- Previsualización de marca de agua antes de publicar.

No publicar automáticamente al terminar una carga. La fotógrafa debe revisar y pulsar **Publicar galería**.

### Compartir
Después de publicar, una sola acción primaria:
**Copiar enlace para el cliente**.

Mostrar:
- Estado del enlace.
- Fecha de vencimiento.
- PIN opcional si está activado.
- Acción para copiar.
- Acción para revocar/regenerar.
- Mensaje claro: cualquier persona con el enlace puede acceder mientras siga vigente, salvo que se active una verificación adicional.

### Seguimiento
Mostrar información útil:
- Aún no abrió.
- Abrió la galería.
- Tiene selección en borrador.
- Selección confirmada.
- Enlace vencido o revocado.

No presentar “visto” como garantía de que la persona miró todas las fotos. No usar seguimiento invasivo ni recopilar datos innecesarios.

### Selección recibida
La pantalla debe mostrar:
- Cantidad elegida y límite.
- Fecha/hora de confirmación.
- Notas generales y por foto.
- Lista de nombres originales e identificadores.
- Botón **Exportar CSV**.
- Botón **Copiar lista**.
- Acción para descargar un manifiesto JSON.
- Historial de versiones si se reabre una selección.

La exportación debe ser estable y legible por programas de edición o por una planilla.

## B. Experiencia del cliente

### Entrada
El enlace abre directamente la galería, sin registro.
- Nombre de la sesión.
- Mensaje breve del fotógrafo.
- Cantidad de imágenes.
- Límite de selección.
- Instrucción simple: “Elegí tus favoritas y confirmá al terminar”.
- Si hay PIN, pedirlo en una pantalla breve.

### Galería
- Diseño fotográfico, con imágenes protagonistas.
- Carga progresiva y miniaturas ligeras.
- Botón de favorito grande y con etiqueta accesible.
- Estado seleccionado claramente visible.
- Contador fijo o fácilmente accesible: “4 de 10 elegidas”.
- Filtros simples: Todas / Elegidas.
- No abrir una imagen por error al intentar marcar favorita.
- Vista ampliada accesible sin perder el progreso.
- Mantener la selección al volver atrás o recargar.
- Guardado automático con indicador: Guardando / Guardado / Sin conexión / Error.

### Confirmación
Al confirmar:
1. Mostrar resumen de cantidad.
2. Pedir una acción explícita.
3. Guardar en servidor.
4. Mostrar confirmación real solo cuando el servidor responda.
5. Informar que Mary recibió la selección.
6. Entregar una referencia de confirmación.

Si el cliente cambia algo después, no sobrescribir silenciosamente la selección confirmada. Crear una nueva versión o solicitar reapertura por parte del fotógrafo.

### Lenguaje
Usar palabras comunes:
- “Elegir” en lugar de “proofing”.
- “Tus favoritas” en lugar de “selección de activos”.
- “Confirmar selección” en lugar de “enviar payload”.
- “El enlace venció” en lugar de códigos técnicos.

## C. Accesibilidad y rendimiento
- Objetivos táctiles recomendados de al menos 44 × 44 CSS px.
- Contraste suficiente en texto, estados y controles.
- Navegación completa por teclado.
- Foco visible.
- Etiquetas para lectores de pantalla.
- No depender solo del color para indicar selección o error.
- Respetar `prefers-reduced-motion`.
- Imágenes con dimensiones reservadas para evitar saltos de layout.
- Miniaturas responsive y carga diferida.
- No cargar originales en la vista cliente.
- Diseñar para conexión móvil lenta y teléfonos modestos.

## D. Diseño visual
Dirección: editorial fotográfica, limpia, sobria y cálida.
- El trabajo fotográfico es el protagonista.
- Espacio en blanco generoso.
- Tipografía legible, no excesivamente decorativa.
- Controles discretos y consistentes.
- Un solo color de acento para acciones principales.
- Estados semánticos reconocibles.
- En móvil, una columna y acciones primarias accesibles con el pulgar.

No confundir “premium” con oscuro, saturado o lleno de efectos. La calidad visual debe surgir de jerarquía, ritmo, tipografía y presentación de las imágenes.

## E. Métricas de experiencia
Medir durante el piloto:
- Tiempo para crear y publicar una sesión.
- Porcentaje de cargas completadas sin asistencia.
- Tiempo del cliente hasta la primera selección.
- Porcentaje de clientes que confirman sin ayuda.
- Errores por dispositivo y navegador.
- Porcentaje de selecciones que Mary puede importar/localizar sin corregir nombres.
- Cantidad de pasos manuales que reemplaza VIDRIERA.

No inventar metas hasta observar una línea base real con Mary.


## Simplificación aplicada al prototipo — diciembre de 2026

La interfaz debe mostrar una tarea principal por pantalla y esconder las acciones poco frecuentes:

- El fotógrafo entra en **Sesiones**, crea una sesión o abre una galería.
- **Preparar fotos** queda como segundo destino; la ayuda es secundaria.
- Las acciones de mantenimiento (duplicar, cerrar, archivar/restaurar) quedan bajo **Más opciones** en cada sesión.
- La vista cliente se abre desde **Ver galería** y oculta la navegación del fotógrafo.
- El cliente solo ve el nombre de la sesión, el contador, una instrucción corta, las fotos y el botón de confirmación.
- Para quitar una foto, vuelve a tocarla; no necesita un botón adicional de limpiar.
- Antes de confirmar, se muestra una confirmación explícita de cantidad.
- La interfaz debe indicar con honestidad que el prototipo guarda los datos localmente y no envía selecciones a Mary.

Esto es una simplificación de interfaz, no la finalización del backend ni de la publicación real de galerías. La versión de producción deberá conservar estos recorridos y conectar cada acción a operaciones seguras del servidor.
