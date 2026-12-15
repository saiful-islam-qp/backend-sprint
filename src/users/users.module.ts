import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { UserRepository } from './user.repository.js';
import { User } from './entities/user.entity.js';
import { PhotosModule } from '../photos/photos.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([User]), PhotosModule],
  controllers: [UsersController],
  providers: [UsersService, UserRepository],
  exports: [UserRepository],
})
export class UsersModule {}
