### Creación de modulos con comandos

nest g res modules/admin/users
nest g res modules/admin/roles
nest g res modules/admin/permissions

### Modulo Inventario
nest g res modules/admin/inventario/categoria
nest g res modules/admin/inventario/marca
nest g res modules/admin/inventario/unidad_medida
nest g res modules/admin/inventario/producto
nest g res modules/admin/inventario/almacen
nest g res modules/admin/inventario/inventario

nest g res modules/admin/inventario/sucursal

### Creando Nuevos Modulos
nest g resource modules/personas --type rest --crud

nest g resource modules/personas/personas-naturales --type rest --crud

nest g resource modules/personas/personas-juridicas --type rest --crud



