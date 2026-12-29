import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
    Unique,
    Check,
    CreateDateColumn,
    UpdateDateColumn
} from 'typeorm';
import type { Relation } from 'typeorm';

import { Producto } from './producto.entity.js';
import { UnidadMedida } from '../../unidad_medida/entities/unidad_medida.entity.js';

@Entity('producto_unidades')
@Unique('UQ_producto_unidad', ['producto', 'unidadMedida'])
@Check('"factor_conversion" > 0')
export class ProductoUnidad {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(
        () => Producto,
        producto => producto.unidades,
        {
            nullable: false,
            onDelete: 'RESTRICT'
        }
    )
    @JoinColumn({ name: 'producto_id' })
    producto: Relation<Producto>;

    @ManyToOne(
        () => UnidadMedida,
        unidad => unidad.unidadesProductos,
        {
            nullable: false,
            onDelete: 'RESTRICT'
        }
    )
    @JoinColumn({ name: 'unidad_medida_id' })
    unidadMedida: Relation<UnidadMedida>;

    @Column({
        type: 'numeric',
        precision: 18,
        scale: 6
    })
    factor_conversion: string;

    @Column({
        type: 'boolean',
        default: false
    })
    permite_compra: boolean;

    @Column({
        type: 'boolean',
        default: false
    })
    permite_venta: boolean;

    @Column({
        type: 'boolean',
        default: true
    })
    estado: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}