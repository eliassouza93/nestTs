import { Body, Controller, Get, Post } from "@nestjs/common";
import { CreateAccountService } from "src/services/reate-account.service";

import { CreateUserDto } from "src/user-dto/create-user.dto";

@Controller("users")
export class CreateAccountController {
  constructor(private createAccountService: CreateAccountService) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.createAccountService.create(createUserDto);
  }

  @Get()
  async findAll() {
    return this.createAccountService.findAll();
  }
}
