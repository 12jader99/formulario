import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  email: string = "";
  password: string = "";
  confirmPassword: string = "";

  iniciarSecion() {
    console.log("correo: " + this.email);
    console.log("password: " + this.password);
    console.log("confirmPassword: " + this.confirmPassword);
  }
}
