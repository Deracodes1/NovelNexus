import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Review } from './entities/review.entity';
// import { UpdateReviewDto } from './dto/update-review.dto';

// reviews.service.ts
@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepo: Repository<Review>,
  ) {}

  async create(dto: CreateReviewDto, userId: string): Promise<Review> {
    // We manually spread the DTO and add the userId from the token
    const review = this.reviewRepo.create({
      ...dto,
      userId,
    });
    return await this.reviewRepo.save(review);
  }

  async remove(id: string, userId: string): Promise<void> {
    const review = await this.reviewRepo.findOne({ where: { id } });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    // Ownership check: Prevent users from deleting others' reviews
    if (review.userId !== userId) {
      throw new ForbiddenException('You can only delete your own reviews');
    }

    await this.reviewRepo.remove(review);
  }
}
