import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';
import { Review } from '../../reviews/entities/review.entity';
@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @OneToMany(() => Review, (reviews) => reviews.userId)
  reviews!: Review[];

  @CreateDateColumn()
  createdAt!: string;
}
