import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
// import { UpdateBookDto } from './dto/update-book.dto';
import { Book } from './entities/book.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
export interface BookStats {
  title: string;
  author: string;
  review_count: string;
}
// books.service.ts
@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepo: Repository<Book>,
  ) {}

  async create(dto: CreateBookDto): Promise<Book> {
    const book = this.bookRepo.create(dto);
    return await this.bookRepo.save(book);
  }
  // LEFT JOIN: Includes books even if they have 0 reviews
  async getBooksStats(): Promise<BookStats[]> {
    return await this.bookRepo
      .createQueryBuilder('book')
      .leftJoin('book.reviews', 'review')
      .select('book.title', 'title')
      .addSelect('book.author', 'author')
      .addSelect('COUNT(review.id)', 'review_count')
      .groupBy('book.id')
      .getRawMany<BookStats>();
  }
  async findAll(): Promise<Book[]> {
    return await this.bookRepo.find({ relations: ['reviews'] });
  }
}
