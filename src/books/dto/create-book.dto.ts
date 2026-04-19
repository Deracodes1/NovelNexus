import { IsString, IsNotEmpty, IsOptional, Matches } from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  author!: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{4}$/, { message: 'publishedYear must be a 4-digit year' })
  publishedYear?: string;
}
