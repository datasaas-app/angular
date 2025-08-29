import { Component, OnInit,DoCheck } from '@angular/core';
import { User } from '../../models/user';// { Usuario } we import the module located at ../models/zapatilla
import { UserService } from '../../services/user.service';// I import this service that is used

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  providers: [UserService]// 'providers' is used to register services, I register it here
})
export class HomeComponent implements OnInit,DoCheck {
public title = 'component-home';
public color: string;
//public user: User;// I can define the array like this; this array will contain everything from 
public user: Array<User>;
  constructor(
  private _userService: UserService
  ) {
    this.user= this._userService.getUser();
    this.color = 'yellow';
  }
// ngOnInit — this type of method is called a Hook and is automatically triggered after the constructor
  ngOnInit(): void {
    console.log('OnInit executed');
  }
  // it runs automatically after the constructor and ngOnInit
  ngDoCheck() {
    console.log('DoCheck');
  }
    onClick(){
    console.log('You clicked');
    
  }

  onblur(){
    console.log('blur event activated');
    
  }

  onKey(){
    console.log('the enter activated');
    
  }

}
