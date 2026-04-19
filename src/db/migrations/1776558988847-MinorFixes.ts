import { MigrationInterface, QueryRunner } from 'typeorm';

export class MinorFixes1776558988847 implements MigrationInterface {
  name = 'MinorFixes1776558988847';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "review" DROP CONSTRAINT "FK_533faf2f9b1449a0520c321813f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" DROP CONSTRAINT "FK_ce907cccd7f171698f6b3708ea4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" DROP CONSTRAINT "CHK_004ebfb66a6873b2fdbf195f56"`,
    );
    await queryRunner.query(`ALTER TABLE "review" DROP COLUMN "userIdId"`);
    await queryRunner.query(`ALTER TABLE "review" DROP COLUMN "bookIdId"`);
    await queryRunner.query(`ALTER TABLE "review" ADD "userId" uuid`);
    await queryRunner.query(`ALTER TABLE "review" ADD "bookId" uuid`);
    await queryRunner.query(
      `ALTER TABLE "book" DROP CONSTRAINT "PK_a3afef72ec8f80e6e5c310b28a4"`,
    );
    await queryRunner.query(`ALTER TABLE "book" DROP COLUMN "id"`);
    await queryRunner.query(
      `ALTER TABLE "book" ADD "id" uuid NOT NULL DEFAULT uuid_generate_v4()`,
    );
    await queryRunner.query(
      `ALTER TABLE "book" ADD CONSTRAINT "PK_a3afef72ec8f80e6e5c310b28a4" PRIMARY KEY ("id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" ADD CONSTRAINT "CHK_324bdbb56f198fb56b34c71ebd" CHECK ("rating" >= 1 AND "rating" <= 5)`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" ADD CONSTRAINT "FK_1337f93918c70837d3cea105d39" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" ADD CONSTRAINT "FK_ae1ec2fd91f77b5df325d1c7b4a" FOREIGN KEY ("bookId") REFERENCES "book"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "review" DROP CONSTRAINT "FK_ae1ec2fd91f77b5df325d1c7b4a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" DROP CONSTRAINT "FK_1337f93918c70837d3cea105d39"`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" DROP CONSTRAINT "CHK_324bdbb56f198fb56b34c71ebd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "book" DROP CONSTRAINT "PK_a3afef72ec8f80e6e5c310b28a4"`,
    );
    await queryRunner.query(`ALTER TABLE "book" DROP COLUMN "id"`);
    await queryRunner.query(`ALTER TABLE "book" ADD "id" SERIAL NOT NULL`);
    await queryRunner.query(
      `ALTER TABLE "book" ADD CONSTRAINT "PK_a3afef72ec8f80e6e5c310b28a4" PRIMARY KEY ("id")`,
    );
    await queryRunner.query(`ALTER TABLE "review" DROP COLUMN "bookId"`);
    await queryRunner.query(`ALTER TABLE "review" DROP COLUMN "userId"`);
    await queryRunner.query(`ALTER TABLE "review" ADD "bookIdId" integer`);
    await queryRunner.query(`ALTER TABLE "review" ADD "userIdId" uuid`);
    await queryRunner.query(
      `ALTER TABLE "review" ADD CONSTRAINT "CHK_004ebfb66a6873b2fdbf195f56" CHECK (((rating >= 1) AND (rating <= 5)))`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" ADD CONSTRAINT "FK_ce907cccd7f171698f6b3708ea4" FOREIGN KEY ("bookIdId") REFERENCES "book"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "review" ADD CONSTRAINT "FK_533faf2f9b1449a0520c321813f" FOREIGN KEY ("userIdId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
