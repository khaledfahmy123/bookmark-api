import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Bookmark, BookmarkDocument } from '../schema/bookmark.schema';
import { Model } from 'mongoose';
import { CreateBookmarkDto } from '../dto/create-bookmark.dto';
import { UpdateBookmarkDto } from '../dto/update-bookmark.dto';

@Injectable()
export class BookmarkRepo {
    constructor(@InjectModel(Bookmark.name) private bookmarkModel: Model<BookmarkDocument>) {}

    async getAll(): Promise<BookmarkDocument[]> {
        return this.bookmarkModel.find().exec();
    }

    async getOne(id: string): Promise<BookmarkDocument> {
        return this.bookmarkModel.findById(id).exec();
    }

    async create(bookmark: CreateBookmarkDto): Promise<BookmarkDocument> {
        return this.bookmarkModel.create(bookmark);
    }

    async update(id: string, bookmark: UpdateBookmarkDto): Promise<BookmarkDocument> {
        return this.bookmarkModel.findByIdAndUpdate(id, bookmark, { new: true }).exec();
    }

    async delete(id: string): Promise<BookmarkDocument> {
        return this.bookmarkModel.findByIdAndDelete(id).exec();
    }
}