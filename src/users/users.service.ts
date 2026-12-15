import { Injectable, ConflictException, ConsoleLogger } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';
import { UserRepository } from './user.repository.js';
import { PhotosService } from '../photos/photos.service.js';

@Injectable()
export class UsersService {
  private logger: ConsoleLogger = new ConsoleLogger(UsersService.name);
  constructor(
    private readonly userRepository: UserRepository,
    private readonly photosService: PhotosService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    try {
      return await this.userRepository.create(createUserDto);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error as any).code === 'ER_DUP_ENTRY'
      ) {
        throw new ConflictException(
          `Email ${createUserDto.email} is already registered`,
        );
      }
      throw error;
    }
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async findOne(id: number): Promise<User> {
    return this.userRepository.findOne(id);
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    return this.userRepository.update(id, updateUserDto);
  }

  async remove(id: number): Promise<void> {
    return this.userRepository.remove(id);
  }
}
