import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * RecentComponent - Display recently accessed boards
 */
@Component({
  selector: 'app-recent',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recent.component.html',
  styleUrls: ['./recent.component.css'],
})
export class RecentComponent {}
