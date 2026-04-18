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
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "book" DROP COLUMN "publishedYear"`);
    await queryRunner.query(`ALTER TABLE "book" DROP COLUMN "author"`);
  }
}
