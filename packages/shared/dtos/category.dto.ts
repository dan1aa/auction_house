import { IsInt, IsOptional, IsPositive, IsString, Length } from "class-validator";

export class CategoryDto {
  @IsString()
  @Length(1)
  name: string;

  @IsString()
  @Length(1)
  @IsOptional()
  slug: string;

  @IsInt()
  @IsPositive()
  @IsOptional()
  parentId: number;
}
