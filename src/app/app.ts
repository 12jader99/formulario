import { Component } from '@angular/core';
import { FormularioComponent }from './formulario/formulario';
import { Login } from './login/login'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormularioComponent, Login],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

}