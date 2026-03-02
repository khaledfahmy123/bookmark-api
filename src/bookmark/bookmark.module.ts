import { Module } from '@nestjs/common';
import { BookmarkController } from './controller/bookmark.controller';
import { BookmarkService } from './service/bookmark.service';
import { BookmarkRepo } from './data/bookmark.repo';
import { Bookmark, BookmarkSchema } from './schema/bookmark.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Bookmark.name, schema: BookmarkSchema },
    ]),
  ],
  controllers: [BookmarkController],
  providers: [BookmarkService, BookmarkRepo],
})
export class BookmarkModule {}
