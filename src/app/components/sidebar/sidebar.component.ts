import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BoardService } from '../../services/board.service';

/**
 * SidebarComponent
 *
 * Left navigation sidebar showing:
 * - Home, Boards, Starred, Recent, Team, Settings links
 * - Board management buttons
 * - Theme-aware styling
 */
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent {
  boardService = inject(BoardService);

  /**
   * Create a new board via the sidebar
   */
  createNewBoard(): void {
    this.boardService.createBoard();
  }
}
