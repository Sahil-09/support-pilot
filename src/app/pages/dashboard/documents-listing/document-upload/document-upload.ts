import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { ApiClient } from '../../../../api-client'; // TitleCasePipe is used in the template

interface FileData {
  file: File;
  name: string;
  size: number;
  status: 'pending' | 'uploading' | 'complete' | 'error';
  progress: number;
}

@Component({
  selector: 'app-document-upload',
  imports: [CommonModule, FormsModule, TitleCasePipe], // Updated imports
  templateUrl: './document-upload.html',
  styleUrl: './document-upload.css',
})
export class DocumentUpload {
  selectedFiles: FileData[] = [];
  constructor(private apiClient:ApiClient) {}

  onFileSelected(event: Event | DragEvent): void {
    let files: FileList | null = null;

    if (event instanceof DragEvent && event.dataTransfer) {
      files = event.dataTransfer.files;
    } else if (event.target instanceof HTMLInputElement && event.target.files) {
      files = event.target.files;
    }

    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        // Prevent duplicate file selection for simplicity in this exercise
        if (!this.selectedFiles.some(f => f.name === file.name && f.size === file.size)) {
            this.selectedFiles.push({
              file: file,
              name: file.name,
              size: file.size,
              status: 'pending',
              progress: 0
            });
        }
      }
    }
    // Clear the input value so the same file can be selected again if needed
    if (event.target instanceof HTMLInputElement) {
        event.target.value = '';
    }
  }

  uploadDocuments(): void {
    if (this.selectedFiles.length === 0) {
      alert('Please select files first.');
      return;
    }

    console.log('Starting upload for:', this.selectedFiles.map(f => f.name));
    const data = new FormData()
    this.selectedFiles.forEach(fileData => {
      if (fileData.status === 'pending' || fileData.status === 'error') {
        fileData.status = 'uploading';
        // Simulate upload progress
        let progress = 0;
        const interval = setInterval(() => {
          progress += 10;
          fileData.progress = progress;
          if (progress >= 100) {
            clearInterval(interval);
            fileData.status = 'complete';
          }
          data.append('files',fileData.file)
        }, 100);
      }
    });
    this.apiClient.ingestDocuments(data).subscribe((el)=>{
      console.log(el);
    })
  }

  formatBytes(bytes: number, decimals: number = 2): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  removeFile(index: number): void {
    this.selectedFiles.splice(index, 1);
  }
}
