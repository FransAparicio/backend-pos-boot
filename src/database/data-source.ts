import 'reflect-metadata';
import { config } from 'dotenv';
import { join } from 'node:path';
import { DataSource } from 'typeorm';
import { User } from '../modules/admin/users/entities/user.entity.js';
import { Role } from '../modules/admin/roles/entities/role.entity.js';
import { Permission } from '../modules/admin/permissions/entities/permission.entity.js';

// El CLI de TypeORM se ejecuta fuera de Nest, por eso cargamos el .env aqui.
config({ path: join(import.meta.dirname, '../../.env'), quiet: true });

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [User, Role, Permission],
  migrations: [join(import.meta.dirname, 'migrations/*{.ts,.js}')],
  synchronize: false,
  logging: false,
});
