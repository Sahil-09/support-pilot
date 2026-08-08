import { Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiClient } from '../api-client';

// Define a basic response interface
interface AuthResponse {
  accessToken: string;
  // Can add user details here if provided by API
  user?: any;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenKey = 'authToken';
  constructor(private apiClient: ApiClient) {
  }

  signUp(userData: any): Observable<AuthResponse> {
    return this.apiClient.signUp(userData)
      .pipe(tap((response:AuthResponse) => this.setToken(response.accessToken)));
  }

  signIn(credentials: any): Observable<AuthResponse> {
    return this.apiClient.signIn(credentials)
      .pipe(tap((response:AuthResponse) => this.setToken(response.accessToken)));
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
