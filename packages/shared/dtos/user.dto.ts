import { IsEmail, IsEnum, IsString, Length } from "class-validator";

export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export class UserDto {
  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  @Length(1)
  password_hash: string;

  @IsEnum(UserRole)
  role: string;
}
