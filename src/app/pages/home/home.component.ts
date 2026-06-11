import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoardService } from '../../services/board.service';

/**
 * HomeComponent
 *
 * Home page showing a countdown timer and board stats.
 *
 * For the countdown timer, we can use:
 * 1. ngx-countdown (npm package)
 * 2. Custom SVG circular progress
 *
 * For now, we'll create a custom countdown display.
 * If you want the exact same animated timer as React,
 * we can add ngx-countdown package.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  boardService = inject(BoardService);

  /**
   * Get the number of boards
   * This is a function (signal) so in template use boards()
   */
  get boardCount(): number {
    return this.boardService.boards().length;
  }

  /**
   * Get count of starred boards
   * In Angular templates, we can't use arrow functions like .filter(b => b.isStarred)
   * So we move this logic to the component class
   */
  get starredCount(): number {
    return this.boardService.boards().filter((b) => b.isStarred).length;
  }

  /**
   * Get count of unstarred boards
   */
  get unstarredCount(): number {
    return this.boardService.boards().filter((b) => !b.isStarred).length;
  }
}
