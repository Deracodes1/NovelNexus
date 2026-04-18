import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddRatingAndCommentToReviews1776463991721 implements MigrationInterface {
  name = 'AddRatingAndCommentToReviews1776463991721';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "review" ADD "rating" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" ADD "comment" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" ADD CONSTRAINT "CHK_004ebfb66a6873b2fdbf195f56" CHECK ("rating" >= 1 AND "rating" <=5)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "review" DROP CONSTRAINT "CHK_004ebfb66a6873b2fdbf195f56"`,
    );

    await queryRunner.query(`ALTER TABLE "review" DROP COLUMN "comment"`);
    await queryRunner.query(`ALTER TABLE "review" DROP COLUMN "rating"`);
  }
}
