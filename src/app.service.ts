import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Welcome to the NovelNexus Api, read books and drop your undiluted reviews without fear or favour';
  }
}
