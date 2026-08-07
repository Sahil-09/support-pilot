import { Component } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DocumentUpload } from './document-upload/document-upload';
@Component({
  selector: 'app-dashboard',
  imports: [MatDialogModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  constructor(private dialog:MatDialog) {
  }

  openModal(){
    const dialogRef = this.dialog.open(DocumentUpload,{
      width: '500px',
    });
  }
}
