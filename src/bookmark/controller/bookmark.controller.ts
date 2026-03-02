import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { BookmarkService } from '../service/bookmark.service';
import { CreateBookmarkDto } from '../dto/create-bookmark.dto';
import { UpdateBookmarkDto } from '../dto/update-bookmark.dto';

@Controller('bookmarks')
export class BookmarkController {
  constructor(private readonly bookmarkService: BookmarkService) {}

  @Get()
  getAll() {
    return this.bookmarkService.getAll();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.bookmarkService.getOne(id);
  }

  @Post()
  create(@Body() bookmark: CreateBookmarkDto) {
    return this.bookmarkService.create(bookmark);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() bookmark: UpdateBookmarkDto) {
    return this.bookmarkService.update(id, bookmark);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.bookmarkService.delete(id);
  }
}
