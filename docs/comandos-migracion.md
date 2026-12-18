# Migraciones TypeORM

El CLI lee la configuracion desde `src/database/data-source.ts` (carga el `.env` y registra las entidades).

## Generar migracion con nombre personalizado

El nombre se pasa como ultimo segmento de la ruta (TypeORM agrega el timestamp delante):

```bash
npm run migration:generate -- src/database/migrations/create_users_table
# Genera: src/database/migrations/<timestamp>-create_users_table.ts
```

Si quieres revisar el SQL sin crear el archivo:

```bash
npm run migration:generate -- --dryrun src/database/migrations/create_users_table
```

## Crear una migracion vacia (sin comparar contra la BD)

```bash
npm run migration:create -- src/database/migrations/add_indexes
```

## Ejecutar / revertir / listar

```bash
npm run migration:show    # Muestra [X] ejecutadas y [ ] pendientes
npm run migration:run     # Ejecuta todas las migraciones pendientes
npm run migration:revert  # Revierte la ultima migracion ejecutada
```

## Eliminar un archivo de migracion

Elimina una migracion que no se haya ejecutado (puedes pasar el nombre
completo o una parte unica del nombre):

```bash
npm run migration:delete -- 1797393265091-create_users_table.ts
# o
npm run migration:delete -- create_users_table
```

Si la migracion ya fue ejecutada, primero debes revertirla con
`npm run migration:revert`; luego puedes eliminarla.

Nota: los scripts usan `tsx` (no se necesita `ts-node`) y las migraciones se
generan en formato ESM porque el proyecto tiene `"type": "module"`.
`migration:generate` necesita conexion activa a PostgreSQL y la base
`DB_DATABASE` creada. No uses `--name=...`; TypeORM no tiene esa opcion, el
nombre va en la ruta del archivo.
