import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookmarkDto } from '../dto/create-bookmark.dto';
import { UpdateBookmarkDto } from '../dto/update-bookmark.dto';
import { BookmarkRepo } from '../data/bookmark.repo';

@Injectable()
export class BookmarkService {
  constructor(private readonly bookmarkRepo: BookmarkRepo) {}

  getAll() {
    return this.bookmarkRepo.getAll();
  }

  async getOne(id: string) {
    const bookmark = await this.bookmarkRepo.getOne(id);
    if (!bookmark) {
      throw new NotFoundException('Bookmark not found');
    }

    return bookmark;
  }

  create(bookmark: CreateBookmarkDto) {
    return this.bookmarkRepo.create(bookmark);
  }

  async update(id: string, bookmark: UpdateBookmarkDto) {
    const updated = await this.bookmarkRepo.update(id, bookmark);
    if (!updated) {
      throw new NotFoundException('Bookmark not found');
    }

    return updated;
  }

  async delete(id: string) {
    const deleted = await this.bookmarkRepo.delete(id);
    if (!deleted) {
      throw new NotFoundException('Bookmark not found');
    }

    return deleted;
  }
}
