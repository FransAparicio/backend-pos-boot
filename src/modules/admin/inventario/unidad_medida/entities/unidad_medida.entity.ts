import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from 'typeorm';
import { Producto } from "../../producto/entities/producto.entity.js";
import { ProductoUnidad } from "../../producto/entities/producto-unidad.entity.js";

export enum TipoMagnitud {
    UNIDAD = 'UNIDAD',
    MASA = 'MASA',
    VOLUMEN = 'VOLUMEN',
    LONGITUD = 'LONGITUD',
    AREA = 'AREA',
    TIEMPO = 'TIEMPO'
}

@Entity("unidades_medida")
export class UnidadMedida {
     @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: 'varchar',
        length: 100,
        unique: true
    })
    nombre: string;

    @Column({
        type: 'varchar',
        length: 15,
        unique: true
    })
    abreviatura: string;

    @Column({
        type: 'enum',
        enum: TipoMagnitud,
        enumName: 'tipo_magnitud_enum'
    })
    tipo_magnitud: TipoMagnitud;

    @Column({
        type: 'boolean',
        default: true
    })
    estado: boolean;

    @OneToMany(
        () => Producto,
        producto => producto.unidadBase
    )
    productosBase: Relation<Producto[]>;

    @OneToMany(
        () => ProductoUnidad,
        productoUnidad => productoUnidad.unidadMedida
    )
    unidadesProductos: Relation<ProductoUnidad[]>;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}
