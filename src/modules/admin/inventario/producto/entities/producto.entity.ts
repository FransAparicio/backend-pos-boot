import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from 'typeorm';
import { Categoria } from "../../categoria/entities/categoria.entity.js";
import { Marca } from "../../marca/entities/marca.entity.js";
import { UnidadMedida } from "../../unidad_medida/entities/unidad_medida.entity.js";
import { ProductoUnidad } from "./producto-unidad.entity.js";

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
    @ManyToOne(
        () => Categoria, 
        categoria => categoria.productos, 
        {
            eager: true,
            nullable: false,
            onDelete: "RESTRICT"        
        })
    @JoinColumn({name: "categoria_id"})
    categoria: Relation<Categoria>;

    // Relación con marca
    @ManyToOne(
        () => Marca,
        {
            nullable: false,
            onDelete: 'RESTRICT'
        }
    )
    @JoinColumn({ name: 'marca_id' })
    marca: Relation<Marca>;

    // Unidad de medida base
    @ManyToOne(
        () => UnidadMedida,
        {
            nullable: false,
            onDelete: 'RESTRICT'
        }
    )
    @JoinColumn({ name: 'unidad_base_id' })
    unidadBase: Relation<UnidadMedida>;

    // Unidades comerciales adicionales
    @OneToMany(
        () => ProductoUnidad,
        unidad => unidad.producto
    )
    unidades: Relation<ProductoUnidad[]>;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

}
