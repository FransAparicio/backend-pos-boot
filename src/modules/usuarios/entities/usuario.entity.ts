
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
import { PersonaNatural } from '../../personas/entities/personas-natural.entity.js';

@Entity('usuarios')
@Index('uq_usuarios_email', ['email'], {
  unique: true,
})
export class Usuario {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    name: 'persona_id',
    type: 'uuid',
    unique: true,
  })
  personaId: string;

  @Column({
    type: 'varchar',
    length: 150,
  })
  email: string;

  @Column({
    name: 'password_hash',
    type: 'varchar',
    length: 255,
    select: false,
  })
  passwordHash: string;

  @Column({
    type: 'boolean',
    default: true,
  })
  estado: boolean;

  @Column({
    name: 'ultimo_acceso',
    type: 'timestamptz',
    nullable: true,
  })
  ultimoAcceso: Date | null;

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

  // Relación con Persona Natural
  @OneToOne(
    () => PersonaNatural,
    (personaNatural) => personaNatural.usuario,
    {
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'persona_id',
    // PersonaNatural usa `personaId` como clave primaria (columna persona_id).
    referencedColumnName: 'personaId',
  })
  personaNatural: Relation<PersonaNatural>;
}
