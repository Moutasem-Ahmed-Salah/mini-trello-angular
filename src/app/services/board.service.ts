import { Injectable } from '@angular/core';
import { signal } from '@angular/core';
import { Board, INITIAL_BOARDS, BOARD_COLORS } from '../models/board';

/**
 * BoardService - Angular Service Pattern
 *
 * In React, you might use useState or Redux.
 * In Angular, services are the way to manage state.
 *
 * @Injectable({ providedIn: 'root' }) means:
 * - This service is available app-wide (singleton)
 * - Only ONE instance exists for the entire app
 * - No need to provide it manually in modules
 *
 * Why use a service?
 * 1. Centralized state management
 * 2. No prop drilling
 * 3. Easy to test
 * 4. Can be shared across multiple components
 */
@Injectable({
  providedIn: 'root',
})
export class BoardService {
  /**
   * Using Angular Signals for reactive state (new in v14+)
   *
   * This is similar to React's useState, but more powerful:
   * - You can pass signals around
   * - Change detection is automatic
   * - No need to manage subscriptions
   *
   * In template: {{ boards() }}
   * In code: this.boards()
   * Update: this.boards.set(newValue)
   * Or: this.boards.update(prev => newPrev)
   */
  boards = signal<Board[]>(INITIAL_BOARDS);

  constructor() {
    // Optional: Add any initialization logic here
  }

  /**
   * Get starred boards
   *
   * Returns a new array of only starred boards
   * Using computed() would be more efficient for signals,
   * but for simplicity we'll use this for now
   */
  getStarredBoards(): Board[] {
    return this.boards().filter((board) => board.isStarred);
  }

  /**
   * Toggle star status on a board
   *
   * This uses the update() method to transform the signal.
   * Similar to React's setState callback:
   *
   * React:  setBoards(prev => prev.map(...))
   * Angular: boards.update(prev => prev.map(...))
   */
  toggleStar(id: string): void {
    this.boards.update((prev) =>
      prev.map((board) =>
        board.id === id ? { ...board, isStarred: !board.isStarred } : board,
      ),
    );
  }

  /**
   * Create a new board with random color
   *
   * This demonstrates how to add items to the signal
   */
  createBoard(title?: string): void {
    const newBoard: Board = {
      id: Date.now().toString(),
      title: title || `New Board ${this.boards().length + 1}`,
      color: BOARD_COLORS[Math.floor(Math.random() * BOARD_COLORS.length)],
      isStarred: false,
    };
    this.boards.update((prev) => [...prev, newBoard]);
  }

  /**
   * Delete a board
   */
  deleteBoard(id: string): void {
    this.boards.update((prev) => prev.filter((board) => board.id !== id));
  }

  /**
   * Update board title
   */
  updateBoardTitle(id: string, newTitle: string): void {
    this.boards.update((prev) =>
      prev.map((board) =>
        board.id === id ? { ...board, title: newTitle } : board,
      ),
    );
  }
}
