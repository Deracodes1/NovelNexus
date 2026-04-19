import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  // Patch,
  // Param,
  // Delete,
} from '@nestjs/common';
import { BooksService, BookStats } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { JwtAuthGuard } from '../guards/jwt-auth-guard/jwt-auth-guard';
// import { UpdateBookDto } from './dto/update-book.dto';

// books.controller.ts
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  @UseGuards(JwtAuthGuard) // Only logged-in users can add books
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }
  @Get('stats')
  async getStats(): Promise<BookStats[]> {
    return await this.booksService.getBooksStats();
  }
  @Get()
  findAll() {
    return this.booksService.findAll();
  }
}
