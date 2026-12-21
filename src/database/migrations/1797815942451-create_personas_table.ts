import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePersonasTable1797815942451 implements MigrationInterface {
    name = 'CreatePersonasTable1797815942451'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "personas_juridicas" ("persona_id" uuid NOT NULL, "razon_social" character varying(180) NOT NULL, "nombre_comercial" character varying(180), "nit" character varying(30), CONSTRAINT "PK_080b39f350be0618591237f60d4" PRIMARY KEY ("persona_id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_persona_juridica_nit" ON "personas_juridicas"  ("nit") `);
        await queryRunner.query(`CREATE TABLE "personas_naturales" ("persona_id" uuid NOT NULL, "nombres" character varying(120) NOT NULL, "apellidos" character varying(120) NOT NULL, "tipo_documento" character varying(30) NOT NULL, "numero_documento" character varying(30) NOT NULL, "fecha_nacimiento" date, CONSTRAINT "PK_7004067678af5a40c26e03d8462" PRIMARY KEY ("persona_id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_persona_natural_documento" ON "personas_naturales"  ("tipo_documento", "numero_documento") `);
        await queryRunner.query(`CREATE TYPE "public"."personas_tipo_persona_enum" AS ENUM('NATURAL', 'JURIDICA')`);
        await queryRunner.query(`CREATE TABLE "personas" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "tipo_persona" "public"."personas_tipo_persona_enum" NOT NULL, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_714aa5d028f8f3e6645e971cecd" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "personas_juridicas" ADD CONSTRAINT "FK_080b39f350be0618591237f60d4" FOREIGN KEY ("persona_id") REFERENCES "personas"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "personas_naturales" ADD CONSTRAINT "FK_7004067678af5a40c26e03d8462" FOREIGN KEY ("persona_id") REFERENCES "personas"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "personas_naturales" DROP CONSTRAINT "FK_7004067678af5a40c26e03d8462"`);
        await queryRunner.query(`ALTER TABLE "personas_juridicas" DROP CONSTRAINT "FK_080b39f350be0618591237f60d4"`);
        await queryRunner.query(`DROP TABLE "personas"`);
        await queryRunner.query(`DROP TYPE "public"."personas_tipo_persona_enum"`);
        await queryRunner.query(`DROP INDEX "public"."uq_persona_natural_documento"`);
        await queryRunner.query(`DROP TABLE "personas_naturales"`);
        await queryRunner.query(`DROP INDEX "public"."uq_persona_juridica_nit"`);
        await queryRunner.query(`DROP TABLE "personas_juridicas"`);
    }

}
