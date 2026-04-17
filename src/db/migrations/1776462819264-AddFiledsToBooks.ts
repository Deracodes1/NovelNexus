import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddFiledsToBooks1776462819264 implements MigrationInterface {
  name = 'AddFiledsToBooks1776462819264';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "book" ADD "author" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "book" ADD "publishedYear" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "email" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "updatedAt"`);
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22"`,
    );
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "email"`);
    await queryRunner.query(`ALTER TABLE "book" DROP COLUMN "publishedYear"`);
    await queryRunner.query(`ALTER TABLE "book" DROP COLUMN "author"`);
  }
}
