import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoardService } from '../../services/board.service';
import { BoardCardComponent } from '../../components/board-card/board-card.component';

/**
 * BoardsComponent - Display all boards
 */
@Component({
  selector: 'app-boards',
  standalone: true,
  imports: [CommonModule, BoardCardComponent],
  templateUrl: './boards.component.html',
  styleUrls: ['./boards.component.css'],
})
export class BoardsComponent {
  boardService = inject(BoardService);
}
