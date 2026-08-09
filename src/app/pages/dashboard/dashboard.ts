import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ApiClient, Feedback, FeedbackStats } from '../../api-client';
import { forkJoin, take, finalize } from 'rxjs';
import { DocumentUpload } from './documents-listing/document-upload/document-upload';
import { AuthService } from '../../services/auth.service';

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
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);

  isLoading = true;
  isDropdownOpen = false;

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
    this.isLoading = true;
    forkJoin([this.apiClient.getAllFeedbacks(), this.apiClient.getStats()])
      .pipe(
        take(1),
        finalize(() => {
          this.isLoading = false;
          this.cdRef.detectChanges();
        })
      )
      .subscribe((res) => {
        this.feedbacks = res[0];
        this.stats = res[1];
      });
  }

  // The viewFeedback function is technically not needed since routerLink is used in the HTML,
  // but keeping it as a stub or for future potential use.
  viewFeedback(id: number): void {
    console.log(`Navigating to detail view for feedback ID: ${id}`);
    this.router.navigate(['/feedback', id]);
  }

  openDownload(){
    const dailog = this.dialog.open(DocumentUpload, {
      width: '600px',
    });
    dailog.afterClosed().subscribe((data)=>{
      if(data?.isRefresh)
        this.router.navigate(['documents'])
    })
  }

  logout() {
    this.authService.removeToken();
    this.router.navigate(['/sign-in']);
  }
}
