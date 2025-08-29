import { Injectable } from '@angular/core';//is a design pattern in which a class requires instances of one or more classes and instead of generating them within its own constructor, it receives them already instantiated by an external mechanism.
//to be able to make ajax requests to an external service to an external url
import { User } from '../models/user';//{ User } we load the module that is in ../models/Usuario
@Injectable()//with this you don't need to use new to invoke it
export class UserService{ //by using export we can use the service

    public user: Array<User>;

    constructor(){
        this.user = [//here I call the array that is of object type and I instantiate the object by giving it the values
        new User('Adrian','Lisciotti','Argentina',40,'masculino',true),
        new User('Juan','Santoro','Mexico',30,'masculino',false),
        new User('Karina','Jelinek','Argentina',40,'femenino',false),
        new User('Luís Nazario','Ronaldo','Brazil',45,'masculino',true),
        new User('Cristiano','Ronaldo','Portugal',40,'masculino',true)
        ];
      }


      getUser(): Array<User>{//this is a User object array type method
        return this.user;//so I can return the object type array
    }



}