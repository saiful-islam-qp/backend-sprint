import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { requestContextStorage } from '../store/request-context.store.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) {}

  create(dto: CreateUserDto): Promise<User> {
    const user = this.repository.create({ ...dto, password: 'asasasad' });
    const ctx = requestContextStorage.getStore();
    console.log('Request ID from context:', ctx?.requestId);
    return this.repository.save(user);
  }

  findAll(): Promise<User[]> {
    return this.repository.find();
  }

  async findOneByEmail(email: string): Promise<User> {
    const user = await this.repository.findOneBy({ email });
    if (!user) throw new NotFoundException(`User #${email} not found`);
    return user;
  }

  async findOneById(id: number): Promise<User> {
    const user = await this.repository.findOneBy({ id });
    if (!user) throw new NotFoundException(`User #${id} not found`);
    return user;
  }

  async findOne(id: number): Promise<User> {
    const user = await this.repository.findOneBy({ id });
    if (!user) throw new NotFoundException(`User #${id} not found`);
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.repository.findOneBy({ email });
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    Object.assign(user, dto);
    return this.repository.save(user);
  }

  // async updateByEmail(email: string, dto: UpdateUserDto): Promise<User> {
  //   const user = await this.findOneByEmail(email);
  //   Object.assign(user, dto);
  //   return this.repository.save(user);
  // }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.repository.softRemove(user);
  }
}
