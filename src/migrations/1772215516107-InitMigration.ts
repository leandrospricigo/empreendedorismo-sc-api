import { MigrationInterface, QueryRunner } from "typeorm";

export class InitMigration1772215516107 implements MigrationInterface {
    name = 'InitMigration1772215516107'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "empreendimentos" (
                "id" varchar PRIMARY KEY NOT NULL,
                "nomeEmpreendimento" varchar(200) NOT NULL,
                "nomeEmpreendedorResponsavel" varchar(200) NOT NULL,
                "municipioSC" varchar(120) NOT NULL,
                "segmentoAtuacao" text NOT NULL,
                "contato" varchar(200) NOT NULL,
                "status" text NOT NULL DEFAULT ('ativo')
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE "empreendimentos"
        `);
    }

}
