import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-verify-otp',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './verify-otp.html',
  styleUrl: './verify-otp.scss'
})
export class VerifyOtpComponent {
  code = '';
  usuario_id: number | null = null;

  constructor(private auth: AuthService, private router: Router) {
    const u = localStorage.getItem('mfa_usuario');
    this.usuario_id = u ? Number(u) : null;

    if (!this.usuario_id) {
      alert('No se encontró sesión activa. Vuelve a iniciar sesión.');
      this.router.navigate(['/login']);
    }
  }

  submit() {
    if (!this.usuario_id) return;
    this.auth.verifyOtp({ usuario_id: this.usuario_id, code: this.code }).subscribe({
      next: (res) => {
        localStorage.removeItem('mfa_usuario');
        localStorage.setItem('token', res.token);
        alert('Autenticación completa');
        this.router.navigate(['/bienvenido']); // Redirige al dashboard
      },
      error: (e) => alert(e.error?.message || 'Código inválido o expirado')
    });
  }

  volverLogin() {
    this.router.navigate(['/login']);
  }
}
