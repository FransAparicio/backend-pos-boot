import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateMarcasUnidadesMedidaTables1797569015208 implements MigrationInterface {
    name = 'CreateMarcasUnidadesMedidaTables1797569015208'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "productos" DROP CONSTRAINT "FK_5aaee6054b643e7c778477193a3"`);
        await queryRunner.query(`CREATE TABLE "marcas" ("id" SERIAL NOT NULL, "nombre" character varying(100) NOT NULL, "descripcion" text, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_29f5713899c32a96a8900143c6f" UNIQUE ("nombre"), CONSTRAINT "PK_0dabf9ed9a15bfb634cb675f7d4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "producto_unidades" ("id" SERIAL NOT NULL, "factor_conversion" numeric(18,6) NOT NULL, "permite_compra" boolean NOT NULL DEFAULT false, "permite_venta" boolean NOT NULL DEFAULT false, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "producto_id" integer NOT NULL, "unidad_medida_id" integer NOT NULL, CONSTRAINT "UQ_producto_unidad" UNIQUE ("producto_id", "unidad_medida_id"), CONSTRAINT "CHK_4756eba68ceb298a5290db7424" CHECK ("factor_conversion" > 0), CONSTRAINT "PK_611df632be04d19527116c5fd86" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."tipo_magnitud_enum" AS ENUM('UNIDAD', 'MASA', 'VOLUMEN', 'LONGITUD', 'AREA', 'TIEMPO')`);
        await queryRunner.query(`CREATE TABLE "unidades_medida" ("id" SERIAL NOT NULL, "nombre" character varying(100) NOT NULL, "abreviatura" character varying(15) NOT NULL, "tipo_magnitud" "public"."tipo_magnitud_enum" NOT NULL, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_e051424ff38ab456319a8e87d1f" UNIQUE ("nombre"), CONSTRAINT "UQ_c737574555e77ba8b2b1d0a10bc" UNIQUE ("abreviatura"), CONSTRAINT "PK_b299f0e6758c0c02ae3e729232a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "productos" ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "productos" ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "productos" ADD "marca_id" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "productos" ADD "unidad_base_id" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "productos" ALTER COLUMN "categoria_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "producto_unidades" ADD CONSTRAINT "FK_0ba2e2672bf6182ae8d0810162a" FOREIGN KEY ("producto_id") REFERENCES "productos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "producto_unidades" ADD CONSTRAINT "FK_aa3d64996e3323d4155df67c6f0" FOREIGN KEY ("unidad_medida_id") REFERENCES "unidades_medida"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "productos" ADD CONSTRAINT "FK_5aaee6054b643e7c778477193a3" FOREIGN KEY ("categoria_id") REFERENCES "categorias"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "productos" ADD CONSTRAINT "FK_db0c18bdd5f379d40ae838e74bd" FOREIGN KEY ("marca_id") REFERENCES "marcas"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "productos" ADD CONSTRAINT "FK_4e2b90119d92518628f053c1026" FOREIGN KEY ("unidad_base_id") REFERENCES "unidades_medida"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "productos" DROP CONSTRAINT "FK_4e2b90119d92518628f053c1026"`);
        await queryRunner.query(`ALTER TABLE "productos" DROP CONSTRAINT "FK_db0c18bdd5f379d40ae838e74bd"`);
        await queryRunner.query(`ALTER TABLE "productos" DROP CONSTRAINT "FK_5aaee6054b643e7c778477193a3"`);
        await queryRunner.query(`ALTER TABLE "producto_unidades" DROP CONSTRAINT "FK_aa3d64996e3323d4155df67c6f0"`);
        await queryRunner.query(`ALTER TABLE "producto_unidades" DROP CONSTRAINT "FK_0ba2e2672bf6182ae8d0810162a"`);
        await queryRunner.query(`ALTER TABLE "productos" ALTER COLUMN "categoria_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "productos" DROP COLUMN "unidad_base_id"`);
        await queryRunner.query(`ALTER TABLE "productos" DROP COLUMN "marca_id"`);
        await queryRunner.query(`ALTER TABLE "productos" DROP COLUMN "updated_at"`);
        await queryRunner.query(`ALTER TABLE "productos" DROP COLUMN "created_at"`);
        await queryRunner.query(`DROP TABLE "unidades_medida"`);
        await queryRunner.query(`DROP TYPE "public"."tipo_magnitud_enum"`);
        await queryRunner.query(`DROP TABLE "producto_unidades"`);
        await queryRunner.query(`DROP TABLE "marcas"`);
        await queryRunner.query(`ALTER TABLE "productos" ADD CONSTRAINT "FK_5aaee6054b643e7c778477193a3" FOREIGN KEY ("categoria_id") REFERENCES "categorias"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
