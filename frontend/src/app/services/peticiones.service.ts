//ALL THIS CONTAINS THE SERVICE FOR SENDING AJAX REQUEST FROM HTTP
// YOU WILL HAVE THE NECESSARY CLASS AND METHODS
import { Injectable } from '@angular/core';//to be able to make ajax requests to an external service to an external url
import { HttpClient, HttpHeaders } from '@angular/common/http';//to be able to make ajax requests to an external service to an external url
import { Observable } from 'rxjs-compat/Observable';//to be able to collect the information that apirest returns to us when we make a request


@Injectable()//decorator to not do new to invoke this class
export class PeticionesService{
    
    public url: string;
	
	constructor(
		public _http: HttpClient //I inject it into the constructor and set this module as a parameter so that it has everything for http requests
	){
		this.url = "https://reqres.in/";//rest services page to test contains a bakeend with user data
	}

//this method has an Observable type parameter to be able to collect the information, which can be string or whatever
getUser(userId:any): Observable<any>{
  
		return this._http.get(this.url+'api/users/'+userId);//_http already contains the package with the necessary methods, get is one of them because it comes to me through get 
  //when invoking get you will be able to set the url parameter that the page has and I will concatenate the other part of the page that calls the user
  //and userId is the parameter that I receive
  }

  	//this method has an Observable type parameter to be able to collect the information, which can be string or whatever
	addUser(user:any): Observable<any>{
		//the parameter that I receive with JSON.stringify I convert to json string
		let params = JSON.stringify(user);
		//HttpHeaders allows me to use headers this Content-Type', 'application/json are the headers I want it to have
		let headers = new HttpHeaders().set('Content-Type', 'application/json');
//_http already contains the package with necessary methods and post because the information comes by post
		//url has the rest services page to test contains a bakend concatenate everything else
		return this._http.post(this.url+'api/useres', params, {headers: headers});
	}


}
