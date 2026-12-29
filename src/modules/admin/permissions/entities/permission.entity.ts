import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { Role } from '../../roles/entities/role.entity.js';

@Entity('permissions')
export class Permission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: true })
  name: string;

  @Column({ type: 'varchar' })
  action: string; // listar, guardar, mostrar, modificar, eliminar,

  @Column({ type: 'varchar' })
  subject: string; // User, Producto, Categoria

  @ManyToMany(() => Role, (role) => role.permissions)
  roles: Relation<Role[]>;
}
