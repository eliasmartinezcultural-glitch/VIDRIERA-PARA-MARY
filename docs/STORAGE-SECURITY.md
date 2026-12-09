# VIDRIERA · Seguridad de Storage

## Buckets requeridos

| Bucket | Visibilidad | Contenido |
|---|---|---|
| `originals` | Private | Archivos originales subidos por Mary. |
| `previews` | Private | Copias reducidas con marca de agua aplicada sobre la imagen. |

Nunca crear un bucket público para fotos de clientes.

## Convención de rutas

`<photographer_uuid>/<gallery_uuid>/<photo_uuid>.<ext>`

La ruta no debe contener nombres completos de clientes, DNI, teléfonos ni datos sensibles.

## Políticas para originales

El fotógrafo autenticado solo puede listar, cargar, reemplazar o eliminar objetos dentro de su propia carpeta y galerías que le pertenecen. El servidor debe comprobar además que el ID de galería está asociado al fotógrafo.

Ejemplo conceptual de política de Storage (ajustar y probar en el proyecto antes de producción):

```sql
create policy "owner_upload_originals"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'originals'
  and (storage.foldername(name))[1] = auth.uid()::text
  and exists (
    select 1 from public.galleries g
    where g.id = ((storage.foldername(name))[2])::uuid
      and g.owner_id = auth.uid()
  )
);

create policy "owner_read_originals"
on storage.objects for select to authenticated
using (
  bucket_id = 'originals'
  and (storage.foldername(name))[1] = auth.uid()::text
  and exists (
    select 1 from public.galleries g
    where g.id = ((storage.foldername(name))[2])::uuid
      and g.owner_id = auth.uid()
  )
);

create policy "owner_delete_originals"
on storage.objects for delete to authenticated
using (
  bucket_id = 'originals'
  and (storage.foldername(name))[1] = auth.uid()::text
  and exists (
    select 1 from public.galleries g
    where g.id = ((storage.foldername(name))[2])::uuid
      and g.owner_id = auth.uid()
  )
);
```

No habilitar lectura anónima de originales. Para reemplazar, mover o borrar, agregar políticas específicas y probar que no se puedan modificar rutas de otros usuarios.

## Políticas para previews

No crear políticas públicas para `previews`. El navegador del cliente no accede al bucket directamente. Una Edge Function valida el token de galería y transmite la imagen procesada desde el bucket privado. La función debe devolver solo la preview con marca de agua.

## Procesamiento de imágenes

Al subir un original:
1. Validar extensión real, MIME y firma binaria; no confiar solo en el nombre.
2. Limitar tamaño, resolución y cantidad por galería.
3. Decodificar en servidor y rechazar archivos corruptos.
4. Corregir orientación EXIF.
5. Quitar EXIF/GPS de la preview.
6. Redimensionar a resolución suficiente para revisar, no para impresión.
7. Comprimir y rasterizar la marca de agua en el archivo final.
8. Guardar la preview en el bucket privado.
9. Marcar la foto como `ready`; si falla, registrar `failed` sin mostrar un enlace roto.
10. Conservar el original privado para el fotógrafo.

## Capturas y descargas

El servidor no debe entregar el original al cliente. Sin embargo, el navegador necesariamente recibe los píxeles de la preview para mostrarla. Por lo tanto, no se puede impedir de forma absoluta una captura, fotografía de pantalla o extracción técnica de esa preview.

La marca de agua debe ser visible y repetida en la imagen, no solamente un elemento CSS superpuesto.
