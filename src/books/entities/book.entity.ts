import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';
import { Review } from '../../reviews/entities/review.entity';
@Entity()
export class Book {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  @Column()
  author!: string;

  @Column({ nullable: true })
  publishedYear!: string;

  @OneToMany(() => Review, (reviews) => reviews.book)
  reviews!: Review[];

  @CreateDateColumn()
  createdAt!: string;
}
