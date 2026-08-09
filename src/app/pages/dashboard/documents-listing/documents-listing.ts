import { Component, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { DocumentUpload } from './document-upload/document-upload';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { io, Socket } from 'socket.io-client';
import { ApiClient, Document, DocumentStatus } from '../../../api-client';
import { RouterLink } from '@angular/router';
import { debounce, distinctUntilChanged, take, finalize } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-documents-listing',
  imports: [MatDialogModule, CommonModule, RouterLink],
  templateUrl: './documents-listing.html',
  styleUrl: './documents-listing.css',
})
export class DocumentsListing implements OnDestroy, OnInit {
  documents: WritableSignal<Document[]> = signal([]);
  isLoading = signal(true);

  private dialog = inject(MatDialog);
  private location = inject(Location);
  private socket: Socket;

  constructor(private apiClient: ApiClient) {
    this.socket = io(environment.SOCKET_URL);
    this.socket.on('connect', () => {
      console.log('Connected to WebSocket server. Socket ID:', this.socket.id);
    });
    this.socket.on(
      'uploadProgress',
      (data: { id: string; percentage: number; status: DocumentStatus }) => {
        console.log('Upload progress update:', data);
        this.documents.update((docs) => {
          return docs.map((doc) => {
            if (doc.id === data.id) {
              return { ...doc, progress: data.percentage, processingStatus: data.status };
            }
            return doc;
          });
        });
      },
    );
  }

  ngOnInit() {
    this.apiClient.getProfile().subscribe((res) => {
      console.log(res);
    });
    this.refreshDocuments();
  }

  get socketId(): string {
    return this.socket.id || '';
  }

  goBack() {
    this.location.back();
  }

  ngOnDestroy() {
    this.socket.close();
  }

  refreshDocuments() {
    this.isLoading.set(true);
    this.apiClient.getDocuments()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe((res: Document[]) => {
        this.documents.set(res);
      });
  }

  openModal() {
    const dialogRef = this.dialog.open(DocumentUpload, {
      width: '600px',
    });
    dialogRef.afterClosed().subscribe((result: { isRefresh: boolean }) => {
      console.log('The dialog was closed', result);
      // Optionally refresh the documents list after upload
      if (result?.isRefresh) this.refreshDocuments();
    });
  }

  formatBytes(bytes: number, decimals: number = 1): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  downloadFile(id: string, fileName: string,i:number) {
    this.documents.update((docs) =>
      docs.map((doc, index) => (index === i ? { ...doc, isLoading: true } : doc)),
    );
    this.apiClient
      .getDocumentUrl(id)
      .pipe(
        take(1))
      .subscribe(async (res) => {
        await this.download(res.url, fileName);
        this.documents.update((docs) =>
          docs.map((doc, index) => (index === i ? { ...doc, isLoading: false } : doc)),
        );
      });
  }

  async download(backendUrl: string, filename = 'downloaded-file') {
    try {
      // 1. Fetch the data from your backend
      const response = await fetch(backendUrl, {
        method: 'GET', // Change to 'POST' if your backend requires it
        headers: {
          // Add Authorization headers here if your backend is protected
          // 'Authorization': `Bearer ${token}`
        },
      });

      if (!response.ok) throw new Error('Network response was not ok');

      // 2. Convert the response tracking data into a Blob object
      const blob = await response.blob();

      // 3. Create a temporary local URL for the Blob
      const localUrl = window.URL.createObjectURL(blob);

      // 4. Create a hidden anchor element to trigger the download
      const link = document.createElement('a');
      link.href = localUrl;
      link.download = filename; // Forces download and sets the file name

      // 5. Append to DOM, trigger click, and cleanup immediately
      document.body.appendChild(link);
      link.click();

      // Cleanup to prevent memory leaks
      document.body.removeChild(link);
      window.URL.revokeObjectURL(localUrl);
    } catch (error) {
      console.error('Download failed:', error);
    }
  }
}
