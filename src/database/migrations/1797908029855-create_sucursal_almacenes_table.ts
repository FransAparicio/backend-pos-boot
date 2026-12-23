import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateSucursalAlmacenesTable1797908029855 implements MigrationInterface {
    name = 'CreateSucursalAlmacenesTable1797908029855'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "usuarios" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "persona_id" uuid NOT NULL, "email" character varying(150) NOT NULL, "password_hash" character varying(255) NOT NULL, "estado" boolean NOT NULL DEFAULT true, "ultimo_acceso" TIMESTAMP WITH TIME ZONE, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_899199fd151861c079720cc508f" UNIQUE ("persona_id"), CONSTRAINT "REL_899199fd151861c079720cc508" UNIQUE ("persona_id"), CONSTRAINT "PK_d7281c63c176e152e4c531594a8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_usuarios_email" ON "usuarios"  ("email") `);
        await queryRunner.query(`CREATE TABLE "proveedores" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "persona_id" uuid NOT NULL, "codigo" character varying(30) NOT NULL, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "REL_8bf76f6cc940c12da4bbe99085" UNIQUE ("persona_id"), CONSTRAINT "PK_1dcf121f19f362fb1b4c0a493a9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_proveedores_codigo" ON "proveedores"  ("codigo") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_proveedores_persona_id" ON "proveedores"  ("persona_id") `);
        await queryRunner.query(`CREATE TABLE "clientes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "persona_id" uuid NOT NULL, "codigo" character varying(30) NOT NULL, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "REL_718a0540a10d174c78f5202d17" UNIQUE ("persona_id"), CONSTRAINT "PK_d76bf3571d906e4e86470482c08" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_clientes_codigo" ON "clientes"  ("codigo") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_clientes_persona_id" ON "clientes"  ("persona_id") `);
        await queryRunner.query(`CREATE TABLE "sucursales" ("id" SERIAL NOT NULL, "nombre" character varying(150) NOT NULL, "direccion" character varying(255) NOT NULL, "telefono" character varying(25) NOT NULL, "ciudad" character varying(255) NOT NULL, CONSTRAINT "PK_c2232960c9e458db5b18d35eeba" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "almacenes" ("id" SERIAL NOT NULL, "nombre" character varying(100) NOT NULL, "codigo" character varying(150), "descripcion" text, "sucursal_id" integer NOT NULL, CONSTRAINT "PK_2af9818dc2019bc97c7d26217e1" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "usuarios" ADD CONSTRAINT "FK_899199fd151861c079720cc508f" FOREIGN KEY ("persona_id") REFERENCES "personas_naturales"("persona_id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "proveedores" ADD CONSTRAINT "FK_8bf76f6cc940c12da4bbe990856" FOREIGN KEY ("persona_id") REFERENCES "personas"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "clientes" ADD CONSTRAINT "FK_718a0540a10d174c78f5202d175" FOREIGN KEY ("persona_id") REFERENCES "personas"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "almacenes" ADD CONSTRAINT "FK_899dcfd117f555a0cbd3aecc4aa" FOREIGN KEY ("sucursal_id") REFERENCES "sucursales"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "almacenes" DROP CONSTRAINT "FK_899dcfd117f555a0cbd3aecc4aa"`);
        await queryRunner.query(`ALTER TABLE "clientes" DROP CONSTRAINT "FK_718a0540a10d174c78f5202d175"`);
        await queryRunner.query(`ALTER TABLE "proveedores" DROP CONSTRAINT "FK_8bf76f6cc940c12da4bbe990856"`);
        await queryRunner.query(`ALTER TABLE "usuarios" DROP CONSTRAINT "FK_899199fd151861c079720cc508f"`);
        await queryRunner.query(`DROP TABLE "almacenes"`);
        await queryRunner.query(`DROP TABLE "sucursales"`);
        await queryRunner.query(`DROP INDEX "public"."uq_clientes_persona_id"`);
        await queryRunner.query(`DROP INDEX "public"."uq_clientes_codigo"`);
        await queryRunner.query(`DROP TABLE "clientes"`);
        await queryRunner.query(`DROP INDEX "public"."uq_proveedores_persona_id"`);
        await queryRunner.query(`DROP INDEX "public"."uq_proveedores_codigo"`);
        await queryRunner.query(`DROP TABLE "proveedores"`);
        await queryRunner.query(`DROP INDEX "public"."uq_usuarios_email"`);
        await queryRunner.query(`DROP TABLE "usuarios"`);
    }

}
