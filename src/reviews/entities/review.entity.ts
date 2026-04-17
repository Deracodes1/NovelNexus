import {
  // Check,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Book } from '../../books/entities/book.entity';
@Entity()
// @Check(`"rating Between 1 AND 5"`)
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (user) => user.id)
  userId!: string;

  @ManyToOne(() => Book, (book) => book.id)
  bookId!: string;

  @CreateDateColumn()
  createdAt!: string;
}
