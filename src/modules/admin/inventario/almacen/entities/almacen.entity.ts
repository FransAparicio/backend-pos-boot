import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from 'typeorm';
import { Sucursal } from "../../sucursal/entities/sucursal.entity.js";

@Entity("almacenes")
export class Almacen {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 100})
    nombre: string;

    @Column({type: "varchar", length: 150, nullable: true})
    codigo: string;

    @Column({type: "text", nullable: true})
    descripcion: string;

    @ManyToOne(() => Sucursal, (suc) => suc.almacenes, {
        nullable: false,
        onDelete: 'RESTRICT',
    })
    @JoinColumn({ name: 'sucursal_id' })
    sucursal: Relation<Sucursal>;
}
