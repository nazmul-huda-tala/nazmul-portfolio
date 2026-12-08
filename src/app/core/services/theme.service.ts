
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  isDarkMode = signal(false);

  constructor() {
    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem('portfolio-theme');
      this.isDarkMode.set(savedTheme === 'dark');
      this.applyTheme();
    }
  }

  toggleTheme(): void {
    this.isDarkMode.update(value => !value);
    this.applyTheme();
  }

  private applyTheme(): void {
    const theme = this.isDarkMode() ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', theme);

    localStorage.setItem('portfolio-theme', theme);
  }
}
