# VIDRIERA

**Previsualización fotográfica y selección ordenada de clientes.**

VIDRIERA es un producto en desarrollo para fotógrafos. Resuelve una sola etapa: presentar previsualizaciones, permitir que el cliente elija sus favoritas y devolver una selección identificable al profesional.

> VIDRIERA no vende, cotiza, cobra, edita ni entrega fotografías originales. El fotógrafo conserva el control del cobro, el trabajo final y la entrega.

## Estado real del proyecto

**Versión 2.0 — prototipo de experiencia interactivo. No es un servicio de producción ni debe utilizarse con fotografías privadas de clientes.**

La interfaz actual permite:
- Crear galerías de demostración con nombre, cliente y límite de selección.
- Buscar y filtrar galerías.
- Abrir la experiencia de selección del cliente.
- Marcar y desmarcar fotografías.
- Respetar un límite de selección en la interfaz.
- Confirmar una selección de demostración.
- Conservar el estado local en el mismo navegador mediante localStorage.
- Usar una interfaz adaptable a escritorio y celular, con controles accesibles y estados claros.

### Qué NO hace todavía
- No recibe ni almacena fotografías cargadas por un fotógrafo.
- No crea enlaces privados compartibles ni gestiona contraseñas.
- No sincroniza datos entre dispositivos o personas.
- No transmite la selección al fotógrafo.
- No tiene cuentas, autenticación, backend ni base de datos.
- No procesa imágenes para generar previews ni aplica marcas de agua en servidor.
- No bloquea capturas de pantalla ni impide que alguien fotografíe la pantalla.

Los datos locales son demostrativos y pueden perderse al borrar los datos del navegador. Las imágenes visibles son fotografías de muestra alojadas externamente.

## Ver el prototipo

Cuando GitHub Pages esté habilitado en **Settings → Pages**, usando `main` y carpeta `/(root)`, la dirección esperada será:

https://eliasmartinezcultural-glitch.github.io/VIDRIERA-PARA-MARY/

La publicación debe comprobarse abriendo la dirección en un navegador; no se debe asumir que está activa hasta verificarla.

## Flujo del producto real

1. El fotógrafo crea una galería.
2. Carga originales en almacenamiento privado.
3. El servidor genera previsualizaciones reducidas y marca de agua.
4. El fotógrafo comparte un enlace privado, revocable y con vencimiento opcional.
5. El cliente revisa y selecciona.
6. El servidor valida el límite y registra la confirmación.
7. El fotógrafo consulta y exporta los identificadores de las fotos elegidas.
8. El fotógrafo continúa con pago, edición y entrega fuera de VIDRIERA.

## Principios no negociables

1. **Originales privados:** nunca deben quedar publicados en una carpeta pública ni accesibles mediante URL abierta.
2. **Autorización real:** el servidor debe comprobar permisos en cada solicitud.
3. **Límites en servidor:** JavaScript ayuda a la experiencia, pero no es una barrera de seguridad.
4. **Confirmación auditable:** registrar selección, versión y fecha de confirmación.
5. **Revocación:** el fotógrafo debe poder cerrar un enlace inmediatamente.
6. **Protección honesta:** las previews reducidas y la marca de agua disuaden la copia casual; no garantizan que nadie capture lo que ve.
7. **Cliente sin fricción:** acceso simple desde un enlace, con texto legible y uso móvil.

## Documentación

- `docs/PRODUCT-SPEC.md` — alcance, roles, flujo y reglas de negocio.
- `docs/ARCHITECTURE.md` — arquitectura prevista y seguridad.
- `docs/RESEARCH.md` — referencias y análisis de plataformas de proofing.
- `docs/ROADMAP.md` — etapas y criterios de avance.
- `docs/TEST-PLAN.md` — pruebas de prototipo y producción.
- `docs/SECURITY-CHECKLIST.md` — controles de seguridad.
- `docs/PILOT-VALIDATION.md` — guion para validar el problema con fotógrafos.

## Próximo hito recomendado

Validar el flujo con fotógrafos reales antes de contratar infraestructura o programar un backend. La pregunta no es si la interfaz gusta: es si les ahorra tiempo, reduce errores de selección y resuelve un problema por el que estarían dispuestos a pagar.

## Créditos

Concepto y desarrollo: **Ocarina Producciones · Elías Martínez**.
