import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from 'typeorm';
import { Almacen } from "../../almacen/entities/almacen.entity.js";

@Entity("sucursales")
export class Sucursal {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 150})
    nombre: string;

    @Column({type: "varchar", length: 255})
    direccion: string;

    @Column({type: "varchar", length: 25})
    telefono: string;

    @Column({type: "varchar", length: 255})
    ciudad: string;

    @OneToMany(() => Almacen,
        (almacen) => almacen.sucursal
    )
    almacenes: Relation<Almacen[]>;

}
