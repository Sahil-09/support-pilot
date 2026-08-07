import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

// Define a basic response interface
interface AuthResponse {
  accessToken: string;
  // Can add user details here if provided by API
  user?: any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.API_URL;
  private tokenKey = 'authToken';

  constructor(private http: HttpClient) {}

  signUp(userData: any): Observable<AuthResponse> {
    const url = `${this.apiUrl}/auth/sign-up`;
    return this.http.post<AuthResponse>(url, userData).pipe(
      tap(response => this.setToken(response.accessToken))
    );
  }

  signIn(credentials: any): Observable<AuthResponse> {
    const url = `${this.apiUrl}/auth/sign-in`;
    return this.http.post<AuthResponse>(url, credentials).pipe(
      tap(response => this.setToken(response.accessToken))
    );
  }

  // Token management methods
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  removeToken(): void {
    localStorage.removeItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    // Basic check: token exists
    return !!this.getToken();
  }
}
