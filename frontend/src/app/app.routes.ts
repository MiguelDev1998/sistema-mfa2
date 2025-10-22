import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';
import { VerifyOtpComponent } from './auth/verify-otp/verify-otp';
import { BienvenidoComponent } from './bienvenido/bienvenido';
import { authGuard } from './guards/auth.guard';
import { otpGuard } from './guards/otp.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'verify-otp', component: VerifyOtpComponent,  canActivate: [otpGuard] },
  { path: 'bienvenido', component: BienvenidoComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
];
