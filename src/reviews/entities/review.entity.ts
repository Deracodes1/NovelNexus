import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Book } from '../../books/entities/book.entity';
@Entity()
@Check(`"rating" >= 1 AND "rating" <=5`)
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (user) => user.id)
  userId!: string;

  @ManyToOne(() => Book, (book) => book.id)
  bookId!: string;

  @Column({ type: 'int' })
  rating!: number;

  @Column({ nullable: true })
  comment!: string;

  @CreateDateColumn()
  createdAt!: string;
}
