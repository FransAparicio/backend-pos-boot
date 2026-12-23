import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/admin/users/users.module.js';
import { RolesModule } from './modules/admin/roles/roles.module.js';
import { PermissionsModule } from './modules/admin/permissions/permissions.module.js';
import { InventarioModule } from './modules/admin/inventario/inventario/inventario.module.js';
import { CategoriaModule } from './modules/admin/inventario/categoria/categoria.module.js';
import { ProductoModule } from './modules/admin/inventario/producto/producto.module.js';
import { AlmacenModule } from './modules/admin/inventario/almacen/almacen.module.js';
import { MarcaModule } from './modules/admin/inventario/marca/marca.module.js';
import { UnidadMedidaModule } from './modules/admin/inventario/unidad_medida/unidad_medida.module.js';
import { PersonasModule } from './modules/personas/personas.module.js';
import { ClientesModule } from './modules/clientes/clientes.module.js';
import { ProveedoresModule } from './modules/proveedores/proveedores.module.js';
import { UsuariosModule } from './modules/usuarios/usuarios.module.js';
import { SucursalModule } from './modules/admin/inventario/sucursal/sucursal.module.js';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: false,
      logging: true,
    }),
    UsersModule,
    RolesModule,
    PermissionsModule,
    CategoriaModule,
    ProductoModule,
    AlmacenModule,
    InventarioModule,
    MarcaModule,
    UnidadMedidaModule,
    PersonasModule,
    ClientesModule,
    ProveedoresModule,
    UsuariosModule,
    SucursalModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
