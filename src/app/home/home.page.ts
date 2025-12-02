import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,

})
export class HomePage {

  constructor() {}

  onSubmit(form: NgForm) {
    console.log('Formulario enviado');
    console.log(form.value);  // <-- Esto imprime en consola
  }

}
