import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from './user.logger';
import { CreateUserDto } from './dto/create-user.dto';
import { updateUserDto } from './dto/update-user.dto';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UserService {
  constructor(private readonly logger: LoggerService) { };

  private users: User[] = [
    { "id": 1, "name": "Nott Nott", "email": "notnott200@gmail.com" },
    { "id": 2, "name": "Aung Aung", "email": "aungaung@example.com" },
    { "id": 3, "name": "Mg Mg", "email": "mgmg@provider.net" },
    { "id": 4, "name": "Aye Aye", "email": "ayeaye@mail.org" },
    { "id": 5, "name": "Hla Hla", "email": "hlahla@domain.com" },
    { "id": 6, "name": "Kyaw Kyaw", "email": "kyawkyaw@service.io" }
  ]

  findAllUsers(name: string = "") {
    this.logger.log("Finding all users");

    return this.users.filter(user =>
      user.name.toLowerCase().includes(name.toLowerCase()),
    )
  }

  getUserById(id: number) {
    this.logger.log(`Finding user id ${id}`);

    const user = this.users.find(user => user.id === id);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    return user;
  }

  createUser(user: CreateUserDto) {
    this.logger.log("Create user");

    const newUser = { id: this.users.length + 1, ...user };
    this.users.push(newUser);

    return newUser;
  }

  updateUser(id: number, user: updateUserDto) {
    this.logger.log(`Update user id ${id}`);

    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return null;

    this.users[index] = { ...this.users[index], ...user };
    return this.users[index];
  }

  deleteUser(id: number) {
    this.logger.log(`Delete user id ${id}`);

    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return null;

    const [deleted] = this.users.splice(index, 1);
    return deleted;
  }
}
