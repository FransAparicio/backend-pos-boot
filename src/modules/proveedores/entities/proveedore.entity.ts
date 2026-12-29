
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Persona } from '../../personas/entities/persona.entity.js';

@Entity('proveedores')
@Index('uq_proveedores_persona_id', ['personaId'], {
  unique: true,
})
@Index('uq_proveedores_codigo', ['codigo'], {
  unique: true,
})
export class Proveedor {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    name: 'persona_id',
    type: 'uuid',
  })
  personaId: string;

  @Column({
    type: 'varchar',
    length: 30,
  })
  codigo: string;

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

  // Relación con Persona
  @OneToOne(
    () => Persona,
    (persona) => persona.proveedor,
    {
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'persona_id',
    referencedColumnName: 'id',
  })
  persona: Relation<Persona>;
}
