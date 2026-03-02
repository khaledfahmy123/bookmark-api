import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BookmarkModule } from './bookmark/bookmark.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/bookmark-api'),
    BookmarkModule,
  ],
})
export class AppModule {}
