import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment';

export interface AuthResponse {
  accessToken: string;
  // Can add user details here if provided by API
  user?: any;
}

export enum DocumentStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

export interface Document {
  id: string;
  fileName: string;
  fileSize: number;
  processingStatus: DocumentStatus;
  createdAt: Date;
  progress?: number; // Optional property for progress percentage
  user?: {
    fullName: string;
  }; // Optional property for progress percentage
  isLoading?:boolean
}

export interface FeedbackStats {
  total: number;
  positive: number;
  negative: number;
  neutral: number;
  aiAnalyzed: number;
}

export interface Feedback {
  id: number;
  title: string;
  sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  createdAt: Date;
  summarize: string;
  analyze: string;
  feedBackText: string;
  categorize: string;
  replySuggestion: string;
  severity: string;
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

  getDocuments() {
    return this.http.get<Document[]>(`${this.apiUrl}/ingest/documents`);
  }

  ingestDocuments(data: any) {
    return this.http.post(`${this.apiUrl}/ingest/addDocument`, data);
  }

  getAllFeedbacks() {
    return this.http.get<Feedback[]>(`${this.apiUrl}/feedback`);
  }

  getFeedback(id: string) {
    return this.http.get<Feedback>(`${this.apiUrl}/feedback/${id}`);
  }

  getStats() {
    return this.http.get<FeedbackStats>(`${this.apiUrl}/feedback/stats`);
  }

  getDocumentUrl(id: string) {
    return this.http.get<{ url: string }>(`${this.apiUrl}/ingest/getDocument/${id}`);
  }
}
