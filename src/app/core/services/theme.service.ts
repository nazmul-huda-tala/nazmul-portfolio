import { Injectable, signal } from '@angular/core';

type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  isDarkMode = signal(false);

  constructor() {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const savedTheme = localStorage.getItem('portfolio-theme');
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    const initialTheme: Theme =
      savedTheme === 'dark' || savedTheme === 'light'
        ? savedTheme
        : prefersDark
          ? 'dark'
          : 'light';

    this.isDarkMode.set(initialTheme === 'dark');
    this.applyTheme(initialTheme);
  }

  toggleTheme(): void {
    this.isDarkMode.update((value) => !value);
    this.applyTheme(this.isDarkMode() ? 'dark' : 'light');
  }

  private applyTheme(theme?: Theme): void {
    if (typeof document === 'undefined') {
      return;
    }

    const activeTheme: Theme = theme ?? (this.isDarkMode() ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', activeTheme);

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('portfolio-theme', activeTheme);
    }
  }
}
