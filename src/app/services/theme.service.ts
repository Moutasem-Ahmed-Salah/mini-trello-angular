import { Injectable } from '@angular/core';
import { signal } from '@angular/core';
import { effect } from '@angular/core';

/**
 * ThemeService - Theme Management
 *
 * Manages dark/light mode for the application.
 * Uses localStorage to persist user preference.
 * Uses signals to make the theme reactive across the app.
 */
@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  /**
   * Current theme state
   * true = dark mode, false = light mode
   */
  isDark = signal<boolean>(this.getInitialTheme());

  constructor() {
    /**
     * effect() runs whenever isDark signal changes
     * This is similar to React's useEffect
     *
     * It automatically tracks signal dependencies
     * No need for dependency arrays like React!
     */
    effect(() => {
      const dark = this.isDark();
      if (dark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    });
  }

  /**
   * Get initial theme from localStorage or system preference
   */
  private getInitialTheme(): boolean {
    const stored = localStorage.getItem('theme');
    if (stored) {
      return stored === 'dark';
    }
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  /**
   * Toggle between dark and light mode
   */
  toggleTheme(): void {
    this.isDark.update((current) => !current);
  }

  /**
   * Set theme explicitly
   */
  setTheme(isDark: boolean): void {
    this.isDark.set(isDark);
  }
}
