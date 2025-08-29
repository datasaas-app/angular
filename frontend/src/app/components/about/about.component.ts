import { Component, OnInit } from '@angular/core';
import { User } from "../../models/user";

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {

  public title = 'about-component';
  public user:any;

  constructor() { 
    this.user= new User('Adrian','Lisciotti','Argentina',35,'masulino',true);
  }

  ngOnInit(): void {
  }

}
