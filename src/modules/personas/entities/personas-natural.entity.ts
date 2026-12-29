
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
import { Usuario } from '../../usuarios/entities/usuario.entity.js';

@Entity('personas_naturales')
@Index(
  'uq_persona_natural_documento',
  ['tipoDocumento', 'numeroDocumento'],
  { unique: true },
)
export class PersonaNatural {
  @PrimaryColumn('uuid', {
    name: 'persona_id',
  })
  personaId: string;

  @Column({
    type: 'varchar',
    length: 120,
  })
  nombres: string;

  @Column({
    type: 'varchar',
    length: 120,
  })
  apellidos: string;

  @Column({
    name: 'tipo_documento',
    type: 'varchar',
    length: 30,
  })
  tipoDocumento: string;

  @Column({
    name: 'numero_documento',
    type: 'varchar',
    length: 30,
  })
  numeroDocumento: string;

  @Column({
    name: 'fecha_nacimiento',
    type: 'date',
    nullable: true,
  })
  fechaNacimiento: Date | null;

  // Relación 1:1
  @OneToOne(
    () => Persona,
    (persona) => persona.personaNatural,
    {
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({
    name: 'persona_id',
    referencedColumnName: 'id',
  })
  persona: Relation<Persona>;

  @OneToOne(
    () => Usuario,
    (usuario) => usuario.personaNatural,
  )
  usuario: Relation<Usuario>;

}
