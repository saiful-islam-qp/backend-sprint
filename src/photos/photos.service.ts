import { Injectable } from '@nestjs/common';

@Injectable()
export class PhotosService {
  async getAll(): Promise<string> {
    return 'All photos';
  }
}
