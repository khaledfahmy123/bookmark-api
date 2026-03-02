import { Injectable } from '@nestjs/common';
import { CreateBookmarkDto } from '../dto/create-bookmark.dto';
import { UpdateBookmarkDto } from '../dto/update-bookmark.dto';

@Injectable()
export class BookmarkService {
  constructor() {}

  getAll() {
    return [];
  }

  getOne(id: string) {
    return {};
  }

  create(bookmark: CreateBookmarkDto) {
    return {};
  }

  update(id: string, bookmark: UpdateBookmarkDto) {
    return {};
  }

  delete(id: string) {
    return {};
  }
}
