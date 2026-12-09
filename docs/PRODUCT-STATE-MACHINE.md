# Reglas de negocio y estados — VIDRIERA

## Alcance de esta etapa

El módulo `src/gallery-domain.js` concentra reglas puras del producto. No conoce la interfaz, no accede a la red y no guarda datos. Esto permite probarlo y reutilizar sus reglas en el frontend y, al portar la lógica, en el backend.

## Flujo de una galería

```text
BORRADOR
  ├─ fotógrafo prepara la sesión
  ├─ cliente selecciona / modifica
  └─ cliente confirma con al menos una foto
       ↓
CONFIRMADA
  └─ una modificación invalida la confirmación
       ↓
BORRADOR
```

Los estados `closed` y `archived` son estados terminales para la selección en esta etapa. El cierre/revocación real debe ser una operación del servidor, no un valor local editable.

## Reglas implementadas

- Nombre de sesión obligatorio, máximo 100 caracteres.
- Identificación del cliente obligatoria, máximo 100 caracteres.
- Límite entero entre 0 y 500; cero significa sin límite.
- Una foto no puede agregarse si ya se alcanzó el máximo.
- Una foto ya seleccionada se puede quitar.
- No se confirma una selección vacía.
- No se confirma una galería cerrada o archivada.
- Cualquier cambio de favoritos vuelve la galería a borrador.
- El progreso se calcula sin superar el 100%.

## Pruebas

El proyecto no necesita dependencias externas para ejecutar pruebas:

```bash
npm test
```

Casos cubiertos en `tests/gallery-domain.test.js`: validación de entradas, creación de sesión, límite de selección, desmarcado, confirmación, progreso y bloqueo de galerías cerradas.

## Qué no significa

Estas reglas todavía corren en el navegador y los datos de demostración siguen guardándose localmente. Un usuario puede modificar el JavaScript o los datos locales. Por eso **no son controles de seguridad ni sincronización entre dispositivos**.

En producción, cada regla debe repetirse y validarse en el servidor:
- comprobar propietario de la galería;
- comprobar que cada foto pertenece a esa galería;
- imponer el límite en la base de datos/función;
- confirmar la selección en una transacción;
- versionar cada confirmación;
- registrar fecha y acceso;
- respetar vencimiento y revocación del token.

## Próxima secuencia técnica

1. Persistencia real en Supabase y autenticación privada de Mary.
2. Creación/edición/cierre de galerías desde el panel.
3. Carga de originales a bucket privado y procesamiento de previews en servidor.
4. Enlace de cliente con token aleatorio, hash, vencimiento y revocación.
5. Galería cliente con selección sincronizada y confirmación versionada.
6. Pruebas de aislamiento entre cuentas y acceso revocado.

No habilitar fotografías reales de clientes hasta completar las pruebas de seguridad.
