import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Role } from "../../roles/entities/role.entity.js";

@Entity("users")
export class User {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type: 'varchar', length: 50})
    name: string;

    @Column({type: 'varchar', unique: true})
    email: string;

    @Column({type: 'varchar'})
    password: string

    @Column({type: 'boolean', default: true})
    status: boolean

    // Realcionando con la tabla roles
    @ManyToMany(()=> Role, {eager: true}) // el eager muestra toda la cadena del objeto
    @JoinTable({
        name: "role_user",
        joinColumn: {name: "user_id"},
        inverseJoinColumn: {name: "role_id"}
    })
    roles: Role[]
}
