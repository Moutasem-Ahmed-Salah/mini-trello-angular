import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoardService } from '../../services/board.service';
import { BoardCardComponent } from '../../components/board-card/board-card.component';

/**
 * StarredComponent - Display only starred boards
 */
@Component({
  selector: 'app-starred',
  standalone: true,
  imports: [CommonModule, BoardCardComponent],
  templateUrl: './starred.component.html',
  styleUrls: ['./starred.component.css'],
})
export class StarredComponent {
  boardService = inject(BoardService);

  /**
   * Get only starred boards
   */
  get starredBoards() {
    return this.boardService.getStarredBoards();
  }
}
