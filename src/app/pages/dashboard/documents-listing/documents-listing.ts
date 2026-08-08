import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { DocumentUpload } from './document-upload/document-upload';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { io, Socket } from 'socket.io-client';
import { ApiClient } from '../../../api-client';

@Component({
  selector: 'app-documents-listing',
  imports: [MatDialogModule],
  templateUrl: './documents-listing.html',
  styleUrl: './documents-listing.css',
})
export class DocumentsListing implements OnDestroy, OnInit {
  private dialog = inject(MatDialog);
  private socket: Socket;

  constructor(private apiClient: ApiClient) {
    this.socket = io('http://localhost:3300');
    this.socket.on('connect', () => {
      console.log('Connected to WebSocket server. Socket ID:', this.socket.id);
    });
  }

  ngOnInit() {
    this.apiClient.getProfile().subscribe((res)=>{
      console.log(res);
    })
  }

  get socketId(): string {
    return this.socket.id || '';
  }

  ngOnDestroy() {
    this.socket.close();
  }

  openModal() {
    const dialogRef = this.dialog.open(DocumentUpload, {
      width: '500px',
    });
  }
}
