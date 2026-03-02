import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsArray,
  IsUrl,
} from 'class-validator';

export class CreateBookmarkDto {
  @IsUrl()
  url: string;

  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}
