import { Column, Entity, OneToMany, PrimaryColumn } from "typeorm";
import type { Relation } from 'typeorm';
import { Producto } from "../../producto/entities/producto.entity.js";

@Entity("categorias")
export class Categoria {

    @PrimaryColumn({type: "int"})
    id:number;

    @Column({type: "varchar", length: 100})
    nombre: string;

    @Column({type: "text", nullable: true})
    descripcion: string;

    // Una categoría tiene muchos productos
    @OneToMany(() => Producto, 
        (producto) => producto.categoria
    )
    productos: Relation<Producto[]>;

}
