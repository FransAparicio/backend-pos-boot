import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from 'typeorm';
import { Producto } from "../../producto/entities/producto.entity.js";
import { Almacen } from "./almacen.entity.js";

@Entity("inventarios")
export class AlmacenProducto{

     @PrimaryGeneratedColumn()
    id: number

    @Column({type: 'int'})
    cantidad_actual: number;

    @Column({type: 'date'})
    fecha_actualizacion: Date;

    @ManyToOne("Almacen", "productos", {eager: true})
    almacen: Relation<Almacen>;

    @ManyToOne("Producto", "almacenes", {eager: true})
    producto: Relation<Producto>;

}