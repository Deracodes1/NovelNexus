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
  @PrimaryGeneratedColumn()
  id!: string;

  @Column()
  title!: string;

  @OneToMany(() => Review, (reviews) => reviews.bookId)
  reviews!: Review[];

  @CreateDateColumn()
  createdAt!: string;
}
