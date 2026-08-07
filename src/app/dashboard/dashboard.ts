import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ClerkSignedInDirective, ClerkUserButtonComponent } from 'ngx-clerk';

@Component({
  selector: 'app-dashboard',
  imports: [ClerkUserButtonComponent, ClerkSignedInDirective],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
