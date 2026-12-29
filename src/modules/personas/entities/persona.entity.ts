
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne
} from 'typeorm';
import type { Relation } from 'typeorm';
import { PersonaJuridica } from './personas-juridica.entity.js';
import { PersonaNatural } from './personas-natural.entity.js';
import { Proveedor } from '../../proveedores/entities/proveedore.entity.js';
import { Cliente } from '../../clientes/entities/cliente.entity.js';

export enum TipoPersona {
  NATURAL = 'NATURAL',
  JURIDICA = 'JURIDICA',
}

@Entity('personas')
export class Persona {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: TipoPersona,
    name: 'tipo_persona',
  })
  tipoPersona: TipoPersona;

  @Column({
    type: 'boolean',
    default: true,
  })
  estado: boolean;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
  })
  updatedAt: Date;

  // Relaciones
  @OneToOne(
    () => PersonaNatural,
    (personaNatural) => personaNatural.persona,
  )
  personaNatural: Relation<PersonaNatural>;

  @OneToOne(
    () => PersonaJuridica,
    (personaJuridica) => personaJuridica.persona,
  )
  personaJuridica: Relation<PersonaJuridica>;

  @OneToOne(
    () => Cliente,
    (cliente) => cliente.persona,
  )
  cliente: Relation<Cliente>;

  @OneToOne(
    () => Proveedor,
    (proveedor) => proveedor.persona,
  )
  proveedor: Relation<Proveedor>;

}