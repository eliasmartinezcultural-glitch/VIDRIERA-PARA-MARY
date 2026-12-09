# VIDRIERA

**Previsualización fotográfica privada y selección de clientes.**

VIDRIERA es un producto en desarrollo para fotógrafos. Su única función es facilitar la etapa previa a la entrega: mostrar previsualizaciones protegidas, permitir que el cliente marque sus favoritas y transmitir esa selección al fotógrafo.

> VIDRIERA no vende fotografías, no procesa pagos, no edita archivos y no entrega originales. La entrega final queda siempre en manos del fotógrafo.

## Estado actual

**Prototipo de interfaz interactivo — no es todavía un servicio seguro de producción.**

- Panel de galerías de demostración.
- Vista de cliente.
- Selección de favoritas.
- Límite de selección configurable en el prototipo.
- Marca de agua visual.
- Diseño adaptable a escritorio y celular.
- Navegación sin instalación.

Los datos y las selecciones de esta demostración se procesan en el navegador. No hay almacenamiento privado, cuentas reales, autenticación, enlaces de galería operativos ni sincronización entre dispositivos.

## Ver el prototipo

GitHub Pages puede publicar el archivo `index.html` desde la rama `main`, carpeta raíz. Una vez habilitado, la dirección esperada será:

https://eliasmartinezcultural-glitch.github.io/VIDRIERA-PARA-MARY/

La publicación debe habilitarse en Settings → Pages.

## Principios del producto

1. **El fotógrafo conserva el control.** VIDRIERA no decide ni realiza la entrega final.
2. **Una sola etapa.** Mostrar, revisar, seleccionar y confirmar.
3. **Cliente sin fricción.** La experiencia final debe abrirse desde un enlace, sin instalar una aplicación.
4. **Privacidad por diseño.** Los originales nunca deben exponerse desde el navegador del cliente.
5. **Protección honesta.** Ningún sitio web puede garantizar que una persona no fotografíe la pantalla o capture una imagen que está viendo.
6. **Accesibilidad.** Interfaz clara, móvil, legible y sencilla.

## Estructura prevista

```
/
├── index.html
├── README.md
└── docs/
    ├── PRODUCT-SPEC.md
    ├── ARCHITECTURE.md
    ├── RESEARCH.md
    └── ROADMAP.md
```

## Próximos pasos técnicos

La versión real necesita un backend y almacenamiento privado. GitHub Pages sirve para alojar la interfaz estática, pero no es un servidor de autenticación, base de datos ni almacenamiento privado de imágenes.

Antes de utilizar fotografías reales de clientes se deben implementar y probar: cuentas de fotógrafos, autorización por galería, enlaces impredecibles, contraseñas almacenadas con hash, límites de intentos, miniaturas generadas en servidor, marcas de agua aplicadas en servidor, almacenamiento privado y registros mínimos de acceso.

## Créditos

Concepto y desarrollo: **Ocarina Producciones** · Elías Martínez.
