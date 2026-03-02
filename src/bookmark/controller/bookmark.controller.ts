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
import { ObjectIdPipe } from '../../common/object-id.pipe';

@Controller('bookmarks')
export class BookmarkController {
  constructor(private readonly bookmarkService: BookmarkService) {}

  @Get()
  getAll() {
    return this.bookmarkService.getAll();
  }

  @Get(':id')
  getOne(@Param('id', ObjectIdPipe) id: string) {
    return this.bookmarkService.getOne(id);
  }

  @Post()
  create(@Body() bookmark: CreateBookmarkDto) {
    return this.bookmarkService.create(bookmark);
  }

  @Put(':id')
  update(
    @Param('id', ObjectIdPipe) id: string,
    @Body() bookmark: UpdateBookmarkDto,
  ) {
    return this.bookmarkService.update(id, bookmark);
  }

  @Delete(':id')
  delete(@Param('id', ObjectIdPipe) id: string) {
    return this.bookmarkService.delete(id);
  }
}
