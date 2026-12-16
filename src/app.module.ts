import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/admin/users/users.module.js';
import { RolesModule } from './modules/admin/roles/roles.module.js';
import { PermissionsModule } from './modules/admin/permissions/permissions.module.js';

@Module({
  imports: [
    // Configuracion del archivo de configuracion .env
    ConfigModule.forRoot(),
    // Configuracion de la Base de Datos
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      // Carga automatica de entidades
      autoLoadEntities: true,

      // Administracion del esquema
      synchronize: false,

      // Mostrar consultas SQL
      logging: true,
    }),
    UsersModule,
    RolesModule,
    PermissionsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
