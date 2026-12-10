# Gestión local de galerías y respaldos

## Funciones agregadas al panel

- **Cerrar:** conserva la galería y bloquea cambios en la vista de selección.
- **Reabrir:** devuelve una galería cerrada al estado de borrador.
- **Archivar:** retira una galería del trabajo activo sin borrarla.
- **Restaurar:** recupera una galería archivada como borrador.
- **Duplicar:** crea una nueva sesión con nombre de copia, sin favoritas ni confirmación heredada.
- **Exportar respaldo:** descarga un JSON con los metadatos y las selecciones locales.
- **Importar respaldo:** valida el formato, límites e identificadores antes de reemplazar los datos locales.

## Alcance del respaldo

El archivo exportado **no incluye fotografías**, archivos originales, previews, usuarios ni información del servidor. Es únicamente una copia de los datos de demostración guardados en el navegador.

La importación reemplaza el conjunto de galerías locales. El usuario debe confirmar antes de hacerlo. Se limita el tamaño del archivo a 5 MB y el parser verifica la versión, formato, identificadores únicos y consistencia de los límites.

## Seguridad y límites

Las operaciones están implementadas en el navegador y pueden ser alteradas por quien controle el dispositivo. No son controles de acceso. En producción:
- cerrar, archivar y restaurar deben validar la propiedad en el servidor;
- duplicar debe crear un registro nuevo en una transacción;
- la importación no debe poder escribir directamente sobre datos de servidor;
- respaldos deben excluir tokens de acceso y secretos;
- las operaciones importantes deben dejar auditoría.

## Pruebas

`npm test` cubre cierre/reapertura, archivo, duplicación, respaldo, validación y rechazo de transiciones inválidas.


## Modelo de estados actualizado

El estado operativo de la galería es independiente de la selección del cliente. La galería usa `draft`, `active`, `closed` o `archived`; la selección usa `draft` o `confirmed`. Confirmar favoritas ya no transforma una galería en un estado llamado `confirmed`. Los respaldos locales anteriores se migran al nuevo modelo al cargarse o importarse.

La publicación (`active`) ya está contemplada en las reglas del dominio, pero el prototipo aún no crea enlaces privados ni publica datos en un servidor.
