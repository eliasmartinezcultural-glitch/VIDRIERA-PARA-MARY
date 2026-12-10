# Reglas de negocio y estados — VIDRIERA

## Principio estructural

El ciclo de vida de una galería y el ciclo de una selección son conceptos distintos. La confirmación del cliente nunca debe cambiar el estado operativo de la galería.

## Estado de galería

- `draft`: privada y en preparación.
- `active`: publicada.
- `closed`: cerrada por el fotógrafo.
- `archived`: archivada y fuera de la operación habitual.

Transiciones locales permitidas:
- draft → active, closed, archived
- active → closed, archived
- closed → draft, active, archived
- archived → draft

El servidor deberá aplicar las mismas reglas y verificar que el fotógrafo sea propietario.

## Estado de selección

- `draft`: selección editable.
- `confirmed`: selección confirmada por el cliente y versionada en producción.

Una galería activa puede tener una selección en borrador o confirmada. Si el cliente modifica una selección confirmada en el prototipo, el estado de selección vuelve a borrador. En producción, la confirmación anterior debe conservarse como una versión histórica y el fotógrafo debe poder reabrir el proceso.

## Estado de fotografía (producción)

- `queued`: en cola.
- `uploading`: en transferencia.
- `processing`: validación y generación de previews.
- `ready`: lista para publicar.
- `failed`: requiere reintento o eliminación.

## Reglas implementadas en el prototipo

- Nombre y cliente obligatorios con límite de longitud.
- Límite entero entre 0 y 500; cero significa sin límite.
- Una foto no puede agregarse si ya se alcanzó el máximo.
- Una foto ya seleccionada se puede quitar.
- No se confirma una selección vacía, duplicada o superior al límite.
- No se puede seleccionar en una galería cerrada o archivada.
- Confirmar una selección no cambia el estado de la galería.
- Modificar favoritas invalida la confirmación local y vuelve la selección a borrador.
- El progreso se calcula solo cuando hay un límite definido; sin límite no se inventa un porcentaje.

## Compatibilidad de datos locales

El prototipo anterior usaba `confirmed` como estado de galería. La nueva lógica migra esos registros locales a:
- galería en `draft` si el estado antiguo era `confirmed`;
- selección en `confirmed` si el registro tenía confirmación.

Los respaldos importados realizan la misma normalización. Esto mantiene los datos de demostración y alinea el modelo con `docs/DATABASE.sql`.

## Límite de seguridad

Estas reglas todavía corren en el navegador y los datos de demostración se guardan localmente. No son controles de seguridad ni sincronización entre dispositivos. En producción, cada regla debe validarse en servidor y, cuando corresponda, dentro de transacciones de base de datos.

## Pruebas

Ejecutar:

```bash
npm test
```

Las pruebas cubren validación de entradas, límite, selección, confirmación, edición posterior, estados de galería, migración de respaldos y transiciones inválidas.
