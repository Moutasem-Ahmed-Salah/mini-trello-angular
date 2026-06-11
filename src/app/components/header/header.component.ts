import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BoardService } from '../../services/board.service';
import { ThemeService } from '../../services/theme.service';

/**
 * HeaderComponent
 *
 * This is similar to your React Header component.
 *
 * @Component decorator defines:
 * - selector: 'app-header' means use <app-header> in HTML
 * - templateUrl: Path to HTML template
 * - styleUrls: Path to component-scoped styles
 * - standalone: true means no NgModule needed
 *
 * standalone: true is the modern Angular way (v14+)
 * It requires importing CommonModule and RouterModule
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  /**
   * Dependency Injection with inject()
   *
   * This is how Angular components access services.
   * Instead of passing props like React, we inject services.
   *
   * inject() is the modern standalone way to inject dependencies.
   * Older way: constructor(private boardService: BoardService) {}
   */
  boardService = inject(BoardService);
  themeService = inject(ThemeService);
}
