
import { config } from 'dotenv';
import { join } from 'node:path';
import { DataSource } from 'typeorm';

// El CLI de TypeORM se ejecuta fuera de Nest, por eso cargamos el .env aqui.
config({ path: join(import.meta.dirname, '../../.env'), quiet: true });

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [join(import.meta.dirname, '../**/*.entity{.ts,.js}')],
  migrations: [join(import.meta.dirname, 'migrations/*{.ts,.js}')],
  synchronize: false,
  logging: false,
});
