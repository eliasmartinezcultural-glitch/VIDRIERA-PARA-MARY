# Dirección de arte y adaptación multidispositivo

**Versión:** primera implementación editorial responsive  
**Fecha:** 10 de diciembre de 2026  
**Estado:** estilos integrados en el prototipo; falta validación visual manual en dispositivos físicos.

## Concepto visual

VIDRIERA adopta una estética editorial fotográfica: cálida, serena, clara y profesional. La interfaz deja de usar el oscuro tecnológico como lenguaje dominante y pasa a una paleta de papel cálido, tinta, verde botánico y acentos naturales. El objetivo es que la fotografía sea la protagonista y que los controles acompañen sin competir.

## Decisiones de diseño
- Fondo marfil cálido y superficies claras.
- Verde profundo para acciones principales y estados positivos.
- Tipografía Manrope para títulos y DM Sans para lectura e interfaz.
- Tarjetas sobrias, bordes suaves y sombras discretas.
- Más aire entre secciones y jerarquía tipográfica editorial.
- Previews verticales en la galería de cliente para favorecer retratos y fotografía social.
- Botones con áreas táctiles amplias.
- Modales adaptados a pantallas pequeñas.
- Respeto por movimiento reducido y modos de alto contraste.

## Adaptación por tamaño
- **Escritorio amplio (1250 px o más):** panel en tres columnas, galería de cliente hasta cinco columnas.
- **Notebook/tablet horizontal (701–1024 px):** dos columnas para sesiones y tres para fotografías.
- **Móvil (hasta 700 px):** una columna para sesiones, grilla de dos columnas para fotografías, navegación en cuadrícula 2×2 y acciones de ancho completo.
- **Móviles compactos (hasta 380 px):** reducción de espacios, controles y grilla de previews para evitar desbordes.

Los breakpoints son puntos de partida del diseño y deben validarse en dispositivos reales, especialmente en navegadores móviles con barras dinámicas.

## Accesibilidad y uso
- Mantener controles con tamaño táctil cómodo.
- Foco visible.
- No depender solo del color para mostrar selección.
- Soporte para teclado.
- Movimiento reducido.
- Formularios con campos amplios y legibles.
- Contadores y mensajes de estado anunciados mediante regiones accesibles ya presentes en el HTML.

## Arquitectura de estilos
La nueva dirección de arte vive en `src/responsive-art-direction.css`, cargada después de los estilos base de `index.html`. Esto permite evolucionar el diseño sin mezclar la capa visual con la lógica de negocio.

## Lo que todavía no está validado
- No se ejecutó una revisión visual en iPhone/Android reales.
- No se verificaron todos los tamaños de tablet.
- No se midió Core Web Vitals ni rendimiento de red real.
- Las fotografías de muestra siguen siendo remotas y el prototipo no equivale a una galería privada de producción.
- No hay sincronización ni backend.

## Lista de control para la próxima validación
1. Teléfono pequeño de 320–360 px.
2. Teléfono habitual de 390–430 px.
3. Tablet vertical y horizontal.
4. Notebook 1366×768.
5. Escritorio 1920 px.
6. Zoom del navegador 200%.
7. Navegación con teclado y lector de pantalla.
8. Conexión móvil lenta.
9. Galerías con muchos elementos y nombres largos.
10. Modal, carga de fotos, selección y confirmación en orientación vertical.
