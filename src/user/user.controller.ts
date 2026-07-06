import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { updateUserDto } from './dto/update-user.dto';
import { UserService } from './user.service';
import { RoleGuard } from 'src/guard/role.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { };

  @Get()
  findAllUsers(@Query("name") name: string) {
    return this.userService.findAllUsers(name);
  }

  @Get(":id")
  getUserById(@Param("id", ParseIntPipe) id: number) {
    return this.userService.getUserById(id);
  }

  @Post()
  createUser(@Body() user: CreateUserDto) {
    return this.userService.createUser(user);
  }

  @Put(":id")
  updateUser(
    @Param("id", ParseIntPipe) id: number,
    @Body() user: updateUserDto
  ) {
    return this.userService.updateUser(id, user);
  }

  @Delete(":id")
  @UseGuards(RoleGuard)
  deleteUser(@Param("id", ParseIntPipe) id: number) {
    return this.userService.deleteUser(id);
  }
}
