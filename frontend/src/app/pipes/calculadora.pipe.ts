/* Pipes are a tool in Angular that allow us to visually transform information, for example, 
   converting text to uppercase or lowercase, or formatting date and time. 
   There are also custom pipes that I can create myself */

// CUSTOM PIPE I load it in appmodule to use it globally
import { Pipe, PipeTransform } from '@angular/core';//import so that the pipes work

@Pipe({//decorator 
	name: 'calculadora'//pipe name
})
  //this class must be imported into app.module
export class CalculadoraPipe implements PipeTransform{//PipeTransform is the interface that will allow me to create the pipe

	// dato | calculadora: otroDato
	// param1              param2

  //I invoke this pipe from the view..in the view it will be something like this {{4 | calculator: 2}}where 4 is the first parameter and 2 the second
  transform(value: any, value_two: any) {//transform mandatory method that takes the first parameter is data 1 of the pipe and the other parameter is data 2
    
		let operaciones = `
			Addition: ${value+value_two} -
			Subtraction: ${value-value_two} -
			Multiplication: ${value*value_two} -
			Division: ${value/value_two} 
		`;

		return operaciones;

	}
}