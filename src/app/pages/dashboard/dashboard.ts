import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { ApiClient, Feedback, FeedbackStats } from '../../api-client';
import { forkJoin, take } from 'rxjs';



@Component({
  selector: 'app-dashboard',
  imports: [MatDialogModule, RouterLink, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  // Inject Router service
  private router = inject(Router);
  private apiClient = inject(ApiClient);
  private cdRef = inject(ChangeDetectorRef);
  stats: FeedbackStats = {
    total: 125,
    positive: 70,
    negative: 25,
    neutral: 30,
    aiAnalyzed: 105,
  };

  feedbacks: Feedback[] =[]

  ngOnInit() {
    this.getData();
  }

  getData() {
    forkJoin([this.apiClient.getAllFeedbacks(), this.apiClient.getStats()])
      .pipe(take(1))
      .subscribe((res) => {
        console.log(res);
        this.feedbacks = res[0];
        this.stats = res[1];
        this.cdRef.detectChanges();
        console.log(this.stats);
      });
  }

  // The viewFeedback function is technically not needed since routerLink is used in the HTML,
  // but keeping it as a stub or for future potential use.
  viewFeedback(id: number): void {
    console.log(`Navigating to detail view for feedback ID: ${id}`);
    this.router.navigate(['/feedback', id]);
  }
}
