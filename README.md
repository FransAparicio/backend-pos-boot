<p align="center">
  <img src="./docs/assets/BootService.png" width="110" alt="BootService Logo" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/nestjs/E0234E" width="110" alt="NestJS Logo" />
</p>

<h1 align="center">Backend POS / Inventarios</h1>

<p align="center">
  API REST desarrollada con <strong>NestJS</strong>, <strong>TypeORM</strong> y <strong>PostgreSQL</strong> para la gestión de ventas (POS), inventarios, usuarios, roles, permisos y personas.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/TypeORM-FE0803?style=for-the-badge&logo=typeorm&logoColor=white" alt="TypeORM" />
  <img src="https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger" />
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/Oxlint-000000?style=for-the-badge&logo=oxc&logoColor=white" alt="Oxlint" />
  <img src="https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black" alt="Prettier" />
  <img src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white" alt="npm" />
  <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" alt="Git" />
</p>

---

## Tabla de contenido

- [Descripción](#descripción)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Requisitos previos](#requisitos-previos)
- [Instalación y puesta en marcha paso a paso](#instalación-y-puesta-en-marcha-paso-a-paso)
- [Variables de entorno](#variables-de-entorno)
- [Scripts disponibles](#scripts-disponibles)
- [Migraciones con TypeORM](#migraciones-con-typeorm)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Modelo de datos](#modelo-de-datos)
- [Endpoints de la API](#endpoints-de-la-api)
- [Documentación Swagger](#documentación-swagger)
- [Pruebas](#pruebas)
- [Calidad de código y formato](#calidad-de-código-y-formato)
- [Compilación y producción](#compilación-y-producción)
- [Solución de problemas](#solución-de-problemas)
- [Estado actual del proyecto](#estado-actual-del-proyecto)

---

## Descripción

Este proyecto es el backend de un sistema **POS (Point of Sale) e inventarios**. Expone una API REST construida con NestJS y persiste la información en PostgreSQL mediante TypeORM.

Incluye módulos para:

- **Administración y seguridad:** usuarios, roles y permisos (relaciones muchos a muchos).
- **Inventarios:** categorías, marcas, unidades de medida, productos, productos por unidad de venta/compra, almacenes e inventario.
- **Personas:** personas naturales y personas jurídicas con relación uno a uno.

La aplicación usa **ES Modules** (`"type": "module"`), por lo que los imports relativos deben terminar en `.js` (por ejemplo, `import { AppModule } from './app.module.js'`).

---

## Tecnologías utilizadas

| Tecnología | Versión | Uso en el proyecto | Icono |
| --- | --- | --- | --- |
| [NestJS](https://nestjs.com/) | `^12.0.1` | Framework principal del backend (módulos, controladores, servicios, inyección de dependencias) | <img src="https://cdn.simpleicons.org/nestjs/E0234E" width="22" alt="NestJS" /> |
| [TypeScript](https://www.typescriptlang.org/) | `^6.0.2` | Lenguaje tipado del proyecto (ES2023, `nodenext`, ESM) | <img src="https://cdn.simpleicons.org/typescript/3178C6" width="22" alt="TypeScript" /> |
| [Node.js](https://nodejs.org/) | `>= 20` | Entorno de ejecución | <img src="https://cdn.simpleicons.org/nodedotjs/5FA04E" width="22" alt="Node.js" /> |
| [PostgreSQL](https://www.postgresql.org/) | 13+ recomendado | Base de datos relacional | <img src="https://cdn.simpleicons.org/postgresql/4169E1" width="22" alt="PostgreSQL" /> |
| [TypeORM](https://typeorm.io/) | `^1.1.4` | ORM para entidades, relaciones y migraciones | <img src="https://cdn.simpleicons.org/typeorm/FE0803" width="22" alt="TypeORM" /> |
| [`pg`](https://node-postgres.com/) | `^8.23.1` | Driver de PostgreSQL para Node.js | <img src="https://cdn.simpleicons.org/postgresql/4169E1" width="22" alt="PostgreSQL" /> |
| [`@nestjs/swagger`](https://docs.nestjs.com/openapi/introduction) | `^12.1.3` | Documentación interactiva de la API (OpenAPI / Swagger UI) | <img src="https://cdn.simpleicons.org/swagger/85EA2D" width="22" alt="Swagger" /> |
| [`@nestjs/config`](https://docs.nestjs.com/configuration) + [`dotenv`](https://github.com/motdotla/dotenv) | `^12.1.1` / `^18.0.10` | Carga y gestión de variables de entorno | <img src="https://cdn.simpleicons.org/dotenv/ECD53F" width="22" alt="dotenv" /> |
| [`class-validator`](https://github.com/typestack/class-validator) + [`class-transformer`](https://github.com/typestack/class-transformer) | `^0.15.1` / `^0.5.1` | Validación y transformación de DTOs con `ValidationPipe` | — |
| [`Vitest`](https://vitest.dev/) | `^4.1.2` | Ejecutor de pruebas unitarias y de integración (e2e) | <img src="https://cdn.simpleicons.org/vitest/6E9F18" width="22" alt="Vitest" /> |
| [`Supertest`](https://github.com/ladjs/supertest) | `^7.0.0` | Pruebas HTTP end-to-end | — |
| [`tsx`](https://tsx.is/) | `^4.23.16` | Ejecución de TypeScript para el CLI de TypeORM y utilidades | — |
| [`Oxlint`](https://oxc.rs/) | `^1.58.0` | Linter rápido con soporte type-aware | <img src="https://cdn.simpleicons.org/oxc/000000" width="22" alt="Oxlint" /> |
| [`Prettier`](https://prettier.io/) | `^3.4.2` | Formateo automático de código | <img src="https://cdn.simpleicons.org/prettier/F7B93E" width="22" alt="Prettier" /> |
| [`npm`](https://www.npmjs.com/) | — | Gestor de paquetes | <img src="https://cdn.simpleicons.org/npm/CB3837" width="22" alt="npm" /> |

---

## Requisitos previos

Antes de levantar el proyecto asegúrate de tener instalado:

- **Node.js 20 o superior** y **npm** (viene incluido con Node.js).
- **PostgreSQL** (versión 13 o superior recomendada) en ejecución local o remota.
- Un cliente de base de datos como **pgAdmin**, **DBeaver** o `psql` (opcional, pero útil para administrar la base de datos).

Puedes verificar tus versiones con:

```bash
node -v
npm -v
psql --version
```

---

## Instalación y puesta en marcha paso a paso

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd backend_pos_boot
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Crear la base de datos en PostgreSQL

Conéctate a PostgreSQL (por ejemplo con `psql` o pgAdmin) y crea la base de datos indicada en el archivo `.env`. Por defecto el proyecto usa `back_nest_pos_boot`.

```sql
CREATE DATABASE back_nest_pos_boot;
```

> **Importante:** las migraciones generan IDs UUID con `uuid_generate_v4()`, por lo que la extensión `uuid-ossp` debe estar habilitada en la base de datos antes de ejecutar las migraciones. Conéctate a la base recién creada y ejecuta:
>
> ```sql
> \c back_nest_pos_boot
> CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
> ```

Si usas pgAdmin, puedes ejecutar el mismo `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";` sobre la base de datos creada.

### 4. Configurar las variables de entorno

Edita el archivo `.env` en la raíz del proyecto con los datos de tu base de datos local (ver la sección [Variables de entorno](#variables-de-entorno)).

> El archivo `.env` está incluido en `.gitignore`; no lo subas al repositorio con credenciales reales.

### 5. Ejecutar las migraciones

Esto crea las tablas, relaciones, índices y tipos enum necesarios en la base de datos:

```bash
npm run migration:run
```

Para verificar el estado de las migraciones:

```bash
npm run migration:show
```

### 6. Levantar la aplicación

Modo desarrollo con recarga automática (watch):

```bash
npm run start:dev
```

La API quedará disponible en la URL configurada en `PORT` (por defecto `http://localhost:4000` según el `.env`; si no se define, el código usa el puerto `3000`).

Puedes probar el endpoint principal:

```bash
curl http://localhost:4000/
# Respuesta esperada: Hello World!
```

### 7. Abrir la documentación Swagger

Con la aplicación en ejecución, abre en el navegador:

```
http://localhost:4000/docs
```

---

## Variables de entorno

El proyecto carga las variables desde el archivo `.env` de la raíz. Si el archivo no existe, créalo con el siguiente contenido y ajusta los valores a tu entorno:

```env
# APLICACION
APP_NAME=BootService
PORT=4000
NODE_ENV=development

# BASE DE DATOS
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=back_nest_pos_boot
```

| Variable | Descripción | Valor por defecto en el código |
| --- | --- | --- |
| `APP_NAME` | Nombre de la aplicación | — |
| `PORT` | Puerto en el que escucha el servidor HTTP | `3000` |
| `NODE_ENV` | Entorno de ejecución (`development`, `production`, etc.) | — |
| `DB_HOST` | Host de PostgreSQL | — |
| `DB_PORT` | Puerto de PostgreSQL | `5432` |
| `DB_USERNAME` | Usuario de PostgreSQL | — |
| `DB_PASSWORD` | Contraseña de PostgreSQL | — |
| `DB_DATABASE` | Nombre de la base de datos | — |

> `src/database/data-source.ts` carga el `.env` por su cuenta (usando `dotenv`), porque el CLI de TypeORM se ejecuta fuera de NestJS.

---

## Scripts disponibles

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando | Descripción |
| --- | --- |
| `npm run start` | Inicia la aplicación en modo normal |
| `npm run start:dev` | Inicia en modo desarrollo con recarga automática (watch) |
| `npm run start:debug` | Inicia en modo depuración con watch |
| `npm run build` | Compila el proyecto a la carpeta `dist/` |
| `npm run start:prod` | Ejecuta la versión compilada (`node dist/main`) |
| `npm run test` | Ejecuta las pruebas unitarias con Vitest |
| `npm run test:watch` | Ejecuta Vitest en modo watch |
| `npm run test:cov` | Ejecuta las pruebas con reporte de cobertura |
| `npm run test:debug` | Ejecuta Vitest en modo depuración |
| `npm run test:e2e` | Ejecuta las pruebas end-to-end |
| `npm run lint` | Ejecuta Oxlint sobre `src/` y `test/` |
| `npm run format` | Formatea `src/**/*.ts` y `test/**/*.ts` con Prettier |
| `npm run migration:create -- <ruta>` | Crea una migración vacía |
| `npm run migration:generate -- <ruta>` | Genera una migración comparando las entidades contra la base de datos |
| `npm run migration:run` | Ejecuta todas las migraciones pendientes |
| `npm run migration:revert` | Revierte la última migración ejecutada |
| `npm run migration:show` | Muestra las migraciones ejecutadas y pendientes |
| `npm run migration:delete -- <archivo-o-nombre>` | Elimina un archivo de migración (y su compilado en `dist/` si existe) |
| `npm run deploy` | Comando de despliegue de NestJS CLI (`nest deploy`) |

---

## Migraciones con TypeORM

La configuración del CLI vive en `src/database/data-source.ts`, que carga el `.env`, registra las entidades y apunta a `src/database/migrations/*`.

### Crear una migración vacía

El nombre se pasa como último segmento de la ruta; TypeORM agrega el timestamp delante:

```bash
npm run migration:create -- src/database/migrations/crear_tabla_almacenes
# Genera: src/database/migrations/<timestamp>-crear_tabla_almacenes.ts
```

### Generar una migración automáticamente desde las entidades

```bash
npm run migration:generate -- src/database/migrations/crear_tabla_almacenes
```

Si solo quieres revisar el SQL sin crear el archivo:

```bash
npm run migration:generate -- --dryrun src/database/migrations/crear_tabla_almacenes
```

### Ejecutar, revertir y consultar

```bash
npm run migration:run      # Ejecuta las migraciones pendientes
npm run migration:revert   # Revierte la última migración ejecutada
npm run migration:show     # Muestra [X] ejecutadas y [ ] pendientes
```

### Eliminar un archivo de migración

Elimina una migración (normalmente una que aún no se ha ejecutado). Puedes pasar el nombre completo o una parte única del nombre:

```bash
npm run migration:delete -- 1797393265091-create_users_table.ts
# o
npm run migration:delete -- create_users_table
```

La configuración actual tiene `synchronize: false`, tanto en `AppModule` como en el `DataSource`, por lo que los cambios de esquema **siempre deben gestionarse mediante migraciones**.

---

## Estructura del proyecto

```text
backend_pos_boot/
├── docs/                                 # Apuntes de comandos de Nest y migraciones
│   └── assets/                           # Recursos gráficos (logo BootService)
├── src/
│   ├── app.controller.ts                 # Controlador raíz (GET /)
│   ├── app.module.ts                     # Módulo raíz: configuración y TypeORM
│   ├── app.service.ts                    # Servicio raíz
│   ├── main.ts                           # Bootstrap, ValidationPipe y Swagger
│   ├── database/
│   │   ├── data-source.ts                # DataSource para el CLI de TypeORM
│   │   ├── delete-migration.ts           # Utilidad para eliminar migraciones
│   │   └── migrations/                   # Migraciones generadas
│   └── modules/
│       ├── admin/
│       │   ├── users/                    # Usuarios
│       │   ├── roles/                    # Roles
│       │   ├── permissions/              # Permisos
│       │   └── inventario/
│       │       ├── categoria/            # Categorías de productos
│       │       ├── marca/                # Marcas
│       │       ├── unidad_medida/        # Unidades de medida
│       │       ├── producto/             # Productos y producto_unidades
│       │       ├── almacen/              # Almacenes (módulo base)
│       │       └── inventario/           # Inventario (módulo base)
│       └── personas/                     # Personas, naturales y jurídicas
├── test/                                 # Pruebas e2e
├── .env                                  # Variables de entorno (no versionado)
├── nest-cli.json                         # Configuración de Nest CLI
├── tsconfig.json                         # Configuración de TypeScript
├── vitest.config.ts                      # Configuración de pruebas unitarias
├── vitest.config.e2e.ts                  # Configuración de pruebas e2e
├── .oxlintrc.json                        # Configuración de Oxlint (linter del proyecto)
└── .prettierrc                           # Configuración de Prettier
```

Cada módulo sigue la estructura estándar de NestJS:

```text
<modulo>/
├── <modulo>.module.ts
├── <modulo>.controller.ts
├── <modulo>.service.ts
├── dto/
│   ├── create-<modulo>.dto.ts
│   └── update-<modulo>.dto.ts
└── entities/
    └── <modulo>.entity.ts
```

---

## Modelo de datos

### Seguridad y usuarios

- **`users`**: `id` (UUID), `name`, `email` (único), `password`, `status`.
- **`roles`**: `id`, `name` (único), `descripcion`.
- **`permissions`**: `id`, `name`, `action` (`listar`, `guardar`, `mostrar`, `modificar`, `eliminar`, ...), `subject` (`User`, `Producto`, `Categoria`, ...).
- **`role_permission`**: tabla intermedia N:M entre `roles` y `permissions` (borrado en cascada).
- **`role_user`**: tabla intermedia N:M entre `users` y `roles` (borrado en cascada).

### Inventario

- **`categorias`**: `id` (clave primaria manual), `nombre`, `descripcion`.
- **`marcas`**: `id`, `nombre` (único), `descripcion`, `estado`, `created_at`, `updated_at`.
- **`unidades_medida`**: `id`, `nombre` (único), `abreviatura` (único), `tipo_magnitud` (`UNIDAD`, `MASA`, `VOLUMEN`, `LONGITUD`, `AREA`, `TIEMPO`), `estado`, `created_at`, `updated_at`.
- **`productos`**: `id`, `nombre`, `descripcion`, `precio_venta_actual`, `imagen`, `estado`, `categoria_id`, `marca_id`, `unidad_base_id`, `created_at`, `updated_at`.
- **`producto_unidades`**: `id`, `producto_id`, `unidad_medida_id`, `factor_conversion` (`> 0`), `permite_compra`, `permite_venta`, `estado`, `created_at`, `updated_at`. Restricción única por `(producto, unidad_medida)`.
- **`almacen`** e **`inventario`**: módulos creados con estructura base; sus entidades y migraciones están pendientes de implementar.

Relaciones principales:

- Un **producto** pertenece a una **categoría**, una **marca** y una **unidad de medida base** (claves foráneas con `ON DELETE RESTRICT`).
- Un **producto** puede tener muchas **unidades comerciales** (`producto_unidades`), cada una con su factor de conversión, lo que permite comprar o vender en distintas unidades de medida.

### Personas

- **`personas`**: `id` (UUID), `tipo_persona` (`NATURAL`, `JURIDICA`), `estado`, `created_at`, `updated_at`.
- **`personas_naturales`**: comparte `persona_id` como PK y FK a `personas` (borrado en cascada); `nombres`, `apellidos`, `tipo_documento`, `numero_documento`, `fecha_nacimiento`. Índice único por `(tipo_documento, numero_documento)`.
- **`personas_juridicas`**: comparte `persona_id` como PK y FK a `personas` (borrado en cascada); `razon_social`, `nombre_comercial`, `nit`. Índice único por `nit`.

---

## Endpoints de la API

La aplicación no configura un prefijo global (`setGlobalPrefix`), por lo que las rutas se montan en la raíz. Todos los controladores CRUD exponen los mismos verbos REST:

| Recurso | Ruta base | Métodos |
| --- | --- | --- |
| Aplicación | `GET /` | Devuelve `Hello World!` |
| Usuarios | `/users` | `POST`, `GET`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Roles | `/roles` | `POST`, `GET`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Permisos | `/permissions` | `POST`, `GET`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Personas | `/personas` | `POST`, `GET`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Categorías | `/categoria` | `POST`, `GET`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Marcas | `/marca` | `POST`, `GET`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Unidades de medida | `/unidad-medida` | `POST`, `GET`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Productos | `/producto` | `POST`, `GET`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Almacenes | `/almacen` | `POST`, `GET`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Inventario | `/inventario` | `POST`, `GET`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |

Ejemplo de llamada:

```bash
curl http://localhost:4000/producto
```

---

## Documentación Swagger

La documentación OpenAPI se genera automáticamente en `src/main.ts` con `@nestjs/swagger` y se publica en:

```
http://localhost:4000/docs
```

Puedes abrir esa URL en el navegador para explorar y probar los endpoints desde Swagger UI. El título configurado es **"BackEnd Api Rest POS/Inventarios"** (versión `1.0`).

---

## Pruebas

El proyecto usa **Vitest** (con `globals: true`) en lugar de Jest:

```bash
# Pruebas unitarias (*.spec.ts)
npm run test

# Modo watch
npm run test:watch

# Cobertura
npm run test:cov

# Pruebas end-to-end (*.e2e-spec.ts)
npm run test:e2e
```

Las pruebas unitarias están junto al código (por ejemplo, `src/app.controller.spec.ts` y los `*.spec.ts` de cada módulo). La prueba e2e principal está en `test/app.e2e-spec.ts`.

> Las pruebas e2e levantan `AppModule`, por lo que requieren que PostgreSQL esté disponible y las variables de entorno configuradas.

---

## Calidad de código y formato

El proyecto usa **Oxlint** como linter (reemplazando a ESLint) y **Prettier** para el formato:

```bash
# Analizar src/ y test/ con reglas type-aware
npm run lint

# Formatear archivos TypeScript
npm run format
```

---

## Compilación y producción

```bash
# Compilar a dist/
npm run build

# Ejecutar la build compilada
npm run start:prod
```

En producción se recomienda:

- Definir las variables de entorno en el sistema (no depender del archivo `.env`).
- Ejecutar las migraciones con `npm run migration:run` antes de iniciar la aplicación.
- Usar un gestor de procesos como PM2, systemd, Docker o el proveedor de despliegue.

---

## Solución de problemas

### `uuid_generate_v4()` no existe o error `function uuid_generate_v4() does not exist`

La extensión `uuid-ossp` no está habilitada en la base de datos. Ejecuta una vez:

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

### Error de conexión a PostgreSQL (`ECONNREFUSED`)

Verifica que el servicio de PostgreSQL esté activo y que los datos de `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD` y `DB_DATABASE` en `.env` sean correctos.

### El puerto ya está en uso (`EADDRINUSE`)

Cambia `PORT` en el archivo `.env` (por ejemplo a `4001`) y reinicia el servidor.

### Las tablas no existen

Asegúrate de haber ejecutado las migraciones:

```bash
npm run migration:run
npm run migration:show
```

### Error al ejecutar el CLI de TypeORM

El CLI usa `src/database/data-source.ts` y `tsx` para ejecutarse; verifica que el archivo `.env` exista en la raíz y tenga las credenciales correctas.

---

## Estado actual del proyecto

- La infraestructura base está lista: NestJS 12 con ESM, validación global, Swagger, configuración por `.env`, TypeORM con PostgreSQL y migraciones.
- Las **entidades** y **migraciones** de usuarios, roles, permisos, categorías, marcas, unidades de medida, productos, producto_unidades y personas ya existen.
- Los **controladores** exponen las rutas CRUD, pero los **servicios y DTOs** de los módulos aún contienen la plantilla generada por NestJS (métodos de ejemplo sin lógica de negocio ni validaciones específicas). Los módulos de **almacén** e **inventario** tienen entidades vacías y están pendientes de implementación.
- Los siguientes pasos naturales son implementar la lógica de negocio en los servicios, completar los DTOs con `class-validator`, agregar autenticación/autorización y desarrollar los módulos de almacén e inventario.

---

## Recursos

- [Documentación de NestJS](https://docs.nestjs.com/)
- [Documentación de TypeORM](https://typeorm.io/)
- [Documentación de PostgreSQL](https://www.postgresql.org/docs/)
- [Documentación de Vitest](https://vitest.dev/)
- [Documentación de Oxlint](https://oxc.rs/docs/guide/usage/linter)

---

## Licencia

Este proyecto es privado (`UNLICENSED` según `package.json`). NestJS es [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
