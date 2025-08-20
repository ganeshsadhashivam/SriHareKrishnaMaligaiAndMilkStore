import { IsEmail, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateVendorDto {
  @IsString()
  name!: string;

  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() gstNumber?: string;
  @IsOptional() @IsUUID() shopId?: string;
}

export class UpdateVendorDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() gstNumber?: string;
  @IsOptional() @IsUUID() shopId?: string;
}
