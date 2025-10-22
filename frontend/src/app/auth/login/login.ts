import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        alert('Se envió el OTP a tu correo electrónico');
        localStorage.setItem('mfa_usuario', res.usuario_id);
        this.router.navigate(['/verify-otp']);
      },
      error: (e) => {
        alert(e.error?.message || 'Credenciales inválidas ');
      }
    });
  }

  irARegistro() {
    this.router.navigate(['/register']);
  }
}

