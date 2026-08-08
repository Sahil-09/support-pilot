import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment';

interface AuthResponse {
  accessToken: string;
  // Can add user details here if provided by API
  user?: any;
}

@Injectable({ providedIn: 'root' })
export class ApiClient {
  private apiUrl = environment.API_URL;
  constructor(private http: HttpClient) {}

  signUp(data: any) {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/sign-up`, data);
  }

  signIn(data: any) {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/sign-in`, data);
  }

  getProfile() {
    return this.http.get(`${this.apiUrl}/auth/profile`);
  }

  ingestDocuments(data: any) {
    return this.http.post(`${this.apiUrl}/auth/ingest/addDocument`, data);
  }
}
