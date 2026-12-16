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
npm run migration:run
npm run migration:revert
npm run migration:show
```

Nota: `migration:generate` necesita conexion activa a PostgreSQL y la base
`DB_DATABASE` creada. No uses `--name=...`; TypeORM no tiene esa opcion, el
nombre va en la ruta del archivo.
