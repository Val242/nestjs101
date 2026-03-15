import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
private users =[
  {
    "id": 1,
    "name": "Alice Johnson",
   "email": "alice.johnson@example.com",
    "role": "ADMIN"
  },
  {
    "id": 2,
    "name": "Brian Smith",
   "email": "brian.smith@example.com",
    "role": "INTERN"
  },
  {
    "id": 3,
    "name": "Catherine Lee",
   "email": "catherine.lee@example.com",
    "role": "ENGINEER"
  },
  {
    "id": 4,
    "name": "Daniel Brown",
   "email": "daniel.brown@example.com",
    "role": "ENGINEER"
  },
  {
    "id": 5,
    "name": "Emily Davis",
   "email": "emily.davis@example.com",
    "role": "INTERN"
  }]

  findAll(role?: 'INTERN'| 'ENGINEER'| 'ADMIN'){
    if(role){
      const rolesArray = this.users.filter(user => user.role === role)
      if(rolesArray.length === 0) throw new NotFoundException ('User Role not Found')
        return rolesArray
    }
    return this.users
  }

  findOne(id: number){
    const user = this.users.find(user=> user.id === id)

    if(!user) throw new NotFoundException('User not found')

    return user;
  }

  create(createUserDto:CreateUserDto){
    const userByHighestId = [...this.users].sort((a,b) => b.id = a.id)
    const newUser = {
        id: userByHighestId[0].id - 1,
        ...createUserDto
    }

    this.users.push(newUser)
    return newUser
  }

  update(id:number , 
    updateUserDto: UpdateUserDto
    ){
    this.users = this.users.map(user => {
        if(user.id === id){
            return{...user, ...updateUserDto}
        }
        return user
    })

    return this.findOne(id)
    }
    delete(id:number){
        const removedUser = this.findOne(id)

        this.users = this.users.filter(user=> user.id !== id)

        return removedUser
    }
}
