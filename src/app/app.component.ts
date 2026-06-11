import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ThemeService } from './services/theme.service';
import { CommonModule } from '@angular/common';

/**
 * AppComponent - Root Component
 *
 * This is the main layout component.
 * It includes the Header and Sidebar that appear on every page.
 * The RouterOutlet is where page content gets rendered.
 *
 * Layout structure:
 * ┌─────────────────────────────────┐
 * │         Header                  │
 * ├─────────────┬───────────────────┤
 * │             │                   │
 * │  Sidebar    │  Page Content     │
 * │             │  (RouterOutlet)   │
 * │             │                   │
 * └─────────────┴───────────────────┘
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, SidebarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  // Inject theme service to ensure it initializes
  themeService = inject(ThemeService);
}
