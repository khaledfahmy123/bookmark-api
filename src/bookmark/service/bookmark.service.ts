import { Injectable } from '@nestjs/common';
import { CreateBookmarkDto } from '../dto/create-bookmark.dto';
import { UpdateBookmarkDto } from '../dto/update-bookmark.dto';
import { BookmarkRepo } from '../data/bookmark.repo';

@Injectable()
export class BookmarkService {
  constructor(private readonly bookmarkRepo: BookmarkRepo) {}

  getAll() {
    return this.bookmarkRepo.getAll();
  }

  getOne(id: string) {
    return this.bookmarkRepo.getOne(id);
  }

  create(bookmark: CreateBookmarkDto) {
    return this.bookmarkRepo.create(bookmark);
  }

  update(id: string, bookmark: UpdateBookmarkDto) {
    return this.bookmarkRepo.update(id, bookmark);
  }

  delete(id: string) {
    return this.bookmarkRepo.delete(id);
  }
}
