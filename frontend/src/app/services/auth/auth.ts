import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({providedIn: 'root'})
export class AuthService {
  private base = 'http://localhost:4000/api/auth';

  constructor(private http: HttpClient) {}

  register(data: {email: string, nombre?: string, password: string}): Observable<any> {
    return this.http.post(`${this.base}/register`, data);
  }
  login(data: {email: string, password: string}): Observable<any> {
    return this.http.post(`${this.base}/login`, data);
  }
  verifyOtp(data: {usuario_id: number, code: string}): Observable<any> {
    return this.http.post(`${this.base}/verify-otp`, data);
  }
}
