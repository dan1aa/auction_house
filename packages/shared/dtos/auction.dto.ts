import { Type } from "class-transformer";
import { IsEnum, IsInt, IsNumber, IsOptional, IsPositive, IsString, Length, Min } from "class-validator";

export enum AuctionStatus {
  DRAFT = 'DRAFT',
  SCHEDULED = 'SCHEDULED',
  ACTIVE = 'ACTIVE',
  ENDED = 'ENDED',
  CANCELLED = 'CANCELLED',
}

export class AuctionDto {

  @IsNumber()
  @IsInt()
  @IsPositive()
  categoryId: number;

  @IsString()
  @Length(3)
  title: string;

  @IsString()
  @Length(20)
  @IsOptional()
  description: string;

  @IsInt()
  // 1 usd
  @Min(100)
  startPrice: number;

  @IsInt()
  // 10 cents
  @Min(10)
  minIncrement: number;

  @IsEnum(AuctionStatus)
  @IsString()
  @IsOptional()
  status: string;

  @Type(() => Date)
  startsAt: Date;

  @Type(() => Date)
  @IsOptional()
  endsAt: Date;
}
