import { Controller, Get, Param, Post, Patch, Delete } from '@nestjs/common';

@Controller('photos')
export class PhotosController {
  constructor() {}

  @Get()
  getAll() {
    return 'Get all photos';
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return `Get photo with id ${id}`;
  }

  @Get('random')
  getRandom() {
    return 'Get random photo';
  }

  @Post()
  create() {
    return 'Create photo';
  }

  @Patch(':id')
  update(@Param('id') id: string) {
    return `Update photo with id ${id}`;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return `Remove photo with id ${id}`;
  }
}
