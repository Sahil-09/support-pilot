import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiClient, Feedback } from '../../api-client';
import { take } from 'rxjs';

@Component({
  selector: 'app-feedback-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './feedback-page.html',
  styleUrl: './feedback-page.css',
})
export class FeedbackPage implements OnInit {
  private route = inject(ActivatedRoute);
  private apiClient = inject(ApiClient);
  private cdkRef = inject(ChangeDetectorRef);

  feedback: Feedback | undefined;
  isLoading = true;

  ngOnInit(): void {
    // Get ID from URL parameter
    this.route.params.subscribe((params) => {
      const feedbackId = params['id']; // + converts string to number
      this.loadFeedback(feedbackId);
    });
  }

  loadFeedback(id: string): void {
    this.isLoading = true;
    // --- MOCK API CALL START ---
    // In a real application, this would be an HTTP call to fetch the data.
    this.apiClient
      .getFeedback(id)
      .pipe(take(1))
      .subscribe((res) => {
        this.isLoading = false;
        this.feedback = res;
        this.cdkRef.detectChanges();
      });
    // --- MOCK API CALL END ---
  }

  getSentimentColor(): string {
    if (!this.feedback) return '';
    switch (this.feedback.sentiment) {
      case 'POSITIVE':
        return 'bg-green-100 text-green-800';
      case 'NEGATIVE':
        return 'bg-red-100 text-red-800';
      case 'NEUTRAL':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  getSeverityColor(): string {
    if (!this.feedback) return '';
    switch (this.feedback.severity) {
      case 'LOW':
        return 'bg-green-100 text-green-800';
      case 'HIGH':
        return 'bg-red-100 text-red-800';
      case 'NORMAL':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}
