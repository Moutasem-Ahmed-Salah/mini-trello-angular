import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Board } from '../../models/board';
import { BoardService } from '../../services/board.service';

/**
 * BoardCardComponent
 *
 * Displays a single board card.
 *
 * @Input property means this component receives data from parent.
 * Similar to React props:
 *
 * React: <BoardCard board={board} />
 * Angular: <app-board-card [board]="board"></app-board-card>
 */
@Component({
  selector: 'app-board-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './board-card.component.html',
  styleUrls: ['./board-card.component.css'],
})
export class BoardCardComponent {
  /**
   * @Input: Receives data from parent component
   * This is similar to React's props.
   */
  @Input() board!: Board;

  /**
   * Inject the service to access board operations
   */
  boardService = inject(BoardService);

  /**
   * Toggle star status for this board
   */
  toggleStar(): void {
    this.boardService.toggleStar(this.board.id);
  }

  /**
   * Delete this board
   */
  deleteBoard(): void {
    this.boardService.deleteBoard(this.board.id);
  }
}
