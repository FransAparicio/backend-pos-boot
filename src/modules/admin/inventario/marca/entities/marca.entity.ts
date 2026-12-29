import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from 'typeorm';
import { Producto } from "../../producto/entities/producto.entity.js";

@Entity("marcas")
export class Marca {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: "varchar",
        length:100,
        unique: true
    })
    nombre: string;

    @Column({
        type: "text",
        nullable: true
    })
    descripcion: string;

    @Column({
        type: "boolean",
        default: true
    })
    estado: boolean

    @OneToMany(
        () => Producto,
        producto => producto.marca
    )
    productos: Relation<Producto[]>;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}
