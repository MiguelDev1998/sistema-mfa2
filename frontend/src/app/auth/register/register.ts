import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent {
  email = '';
  nombre = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.auth
      .register({ email: this.email, nombre: this.nombre, password: this.password })
      .subscribe({
        next: () => {
          alert('Usuario registrado correctamente. Ahora inicia sesión.');
          this.router.navigate(['/login']);
        },
        error: (e) => alert(e.error?.message || 'Error al registrar usuario ')
      });
  }

  irALogin() {
    this.router.navigate(['/login']);
  }
}
