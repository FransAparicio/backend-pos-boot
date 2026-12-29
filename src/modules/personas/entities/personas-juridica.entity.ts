
import {
  Entity,
  PrimaryColumn,
  Column,
  OneToOne,
  JoinColumn,
  Index
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Persona } from './persona.entity.js';

@Entity('personas_juridicas')
@Index(
  'uq_persona_juridica_nit',
  ['nit'],
  { unique: true },
)
export class PersonaJuridica {
  @PrimaryColumn('uuid', {
    name: 'persona_id',
  })
  personaId: string;

  @Column({
    name: 'razon_social',
    type: 'varchar',
    length: 180,
  })
  razonSocial: string;

  @Column({
    name: 'nombre_comercial',
    type: 'varchar',
    length: 180,
    nullable: true,
  })
  nombreComercial: string | null;

  @Column({
    type: 'varchar',
    length: 30,
    nullable: true,
  })
  nit: string | null;

  // Relación 1:1
  @OneToOne(
    () => Persona,
    (persona) => persona.personaJuridica,
    {
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({
    name: 'persona_id',
    referencedColumnName: 'id',
  })
  persona: Relation<Persona>;
}