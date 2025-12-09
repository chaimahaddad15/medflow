import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
<<<<<<< HEAD
import { EmailModule } from '../email/email.module';

@Module({
  imports: [EmailModule],
=======

@Module({
>>>>>>> update2
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
