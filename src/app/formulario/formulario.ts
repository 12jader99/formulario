import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrls: ['./formulario.css'],
})
export class FormularioComponent {
  nombre: string = "";
  correo: string = "";
  password: string = "";
  confirmPassword: string = "";
  rol: string = "";
  estado: boolean = false;

  guardar() {
    console.log("nombre: " + this.nombre);
    console.log("correo: " + this.correo);
    console.log("rol: " + this.rol);
    console.log("estado: " + (this.estado ? 'activo' : 'inactivo'));
  }

  cancelar() {
    this.nombre = "";
    this.correo = "";
    this.password = "";
    this.confirmPassword = "";
    this.rol = "";
    this.estado = false;
  }
}



