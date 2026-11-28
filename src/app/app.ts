import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  scrolled = signal(false);
  menuOpen = signal(false);
  progress = signal(0);
  year = new Date().getFullYear();
  links = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    const h = document.documentElement;
    this.scrolled.set(h.scrollTop > 30);
    this.progress.set((h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100);
  }

  onActivate() {
    window.scrollTo({ top: 0 });
    this.menuOpen.set(false);
  }
}
