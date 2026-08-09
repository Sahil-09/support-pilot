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

  getSentimentClasses(): string {
    if (!this.feedback) return '';
    switch (this.feedback.sentiment) {
      case 'POSITIVE':
        return 'bg-[#16a34a]/10 text-[#16a34a] border-[#16a34a]/30';
      case 'NEGATIVE':
        return 'bg-error-container text-on-error-container border-error-container/50';
      case 'NEUTRAL':
      default:
        return 'bg-surface-variant text-on-surface border-outline-variant/50';
    }
  }

  getSeverityClasses(): string {
    if (!this.feedback) return '';
    switch (this.feedback.severity) {
      case 'LOW':
        return 'bg-[#16a34a]/10 text-[#16a34a] border-[#16a34a]/30';
      case 'HIGH':
        return 'bg-error-container text-on-error-container border-error-container/50';
      case 'NORMAL':
      default:
        return 'bg-surface-variant text-on-surface border-outline-variant/50';
    }
  }

  getDotColor(type: string): string {
    if (type === 'POSITIVE' || type === 'LOW') return 'bg-[#16a34a]';
    if (type === 'NEGATIVE' || type === 'HIGH') return 'bg-error';
    return 'bg-on-surface-variant';
  }
}
