import { IsString, IsNotEmpty, IsPhoneNumber } from "class-validator";

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;
  @IsPhoneNumber("BR")
  phone: string;
}
