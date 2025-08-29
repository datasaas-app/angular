import { Component, OnInit } from '@angular/core';
import { PeticionesService} from '../../services/peticiones.service';// HERE WE IMPORT THE CLASS from ../services/peticiones.service to be able to use it

@Component({
  selector: 'app-externo',
  templateUrl: './externo.component.html',
  styleUrls: ['./externo.component.css'],
  providers:[PeticionesService]//providers to use services if or if you have to load them here I load it
})
export class ExternoComponent implements OnInit {

  public user: any;
  public userId: any;
  public fecha: any;
  public new_user: any;
  public usuario_guardado:any;

  constructor(
    private _peticionesService: PeticionesService
  ) {
    this.userId = 1;//by default it will have 1
    //that name job tells me the test apirest of the page, you have to put it like this "" empty because I am going to fill it out with the form
    this.new_user = {
                "name": "",
                "job": ""
            };
   }

  ngOnInit(): void {
    this.fecha = new Date();

    this.cargaUsuario();//load the default function
  }

  cargaUsuario() {
    this.user = false;// I set it to false by default so that while it's false, the view shows a "loading..." message.
      // _peticionesService includes everything from the service—the class and all its dependencies—and I call the getUser method.
     // I can also call a subscribe method to subscribe and receive the result it returns.
     // This method accepts two callback functions: one to handle the result and one to handle a potential error.
    this._peticionesService.getUser(this.userId).subscribe(
    
      result => {
        this.user = result.data;// data is the array that holds the data obtained from the sample API REST page.
      },
      error => {
        console.log(<any>error);
      }
    );
  }

  onSubmit(form:any){// From the view, when the submit button is clicked, this function is called, and the parameter contains the entire form.

    this._peticionesService.addUser(this.new_user).subscribe(
      response => {
        this.usuario_guardado = response;
        console.log(response);
        // Clears the form
        form.reset();
      },
      error => {
        console.log(<any>error);
      }
    );

  }

}

