import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity.js";

@Entity("productos")
export class Producto {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 200})
    nombre: string;

    @Column({type: "text"})
    descripcion: string;

    @Column({type: "decimal", precision: 12, scale: 2})
    precio_venta_actual: number;

    @Column({type: "varchar", length: 255, nullable: true})
    imagen: string;

    @Column({type: "boolean", default: true})
    estado: boolean;

    // Muchos productos pertenecen a una categoría
    @ManyToOne(() => Categoria, categoria => categoria.productos, {eager: true})
    @JoinColumn({name: "categoria_id"})
   categoria: Categoria;
}
