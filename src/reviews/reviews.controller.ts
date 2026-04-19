import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../guards/jwt-auth-guard/jwt-auth-guard';
import { GetUser } from '../decorators/get-user.decorator';
import { ReviewsService, DetailedReview } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
// import { UpdateReviewDto } from './dto/update-review.dto';

// reviews.controller.ts
@Controller('reviews')
@UseGuards(JwtAuthGuard)
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  create(
    @Body() dto: CreateReviewDto,
    @GetUser('sub') userId: string, // Extract sub from JWT
  ) {
    return this.reviewsService.create(dto, userId);
  }
  @Get('detailed')
  async getDetailed(): Promise<DetailedReview[]> {
    return await this.reviewsService.getDetailedReviews();
  }
  @Delete(':id')
  remove(@Param('id') id: string, @GetUser('sub') userId: string) {
    return this.reviewsService.remove(id, userId);
  }
}
