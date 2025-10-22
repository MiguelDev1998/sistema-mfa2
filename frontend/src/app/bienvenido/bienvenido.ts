import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bienvenido',
  standalone: true,
  imports: [],
  templateUrl: './bienvenido.html',
  styleUrl: './bienvenido.scss'
})
export class BienvenidoComponent {
  constructor(private router: Router) {}

  salir() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
