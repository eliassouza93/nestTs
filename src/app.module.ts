import { Module } from "@nestjs/common";

import { CreateAccountController } from "./controllers/create-account.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { CreateAccountService } from "./services/reate-account.service";



@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [User],
      synchronize: true, // cuidado em produção
    }),
    TypeOrmModule.forFeature([User]),
  ],
  controllers: [CreateAccountController],
  providers: [CreateAccountService]


})

export class AppModule { }