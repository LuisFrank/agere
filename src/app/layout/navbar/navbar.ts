import { Component, HostListener, inject, signal } from '@angular/core';
import { ContentService } from '../../core/services/content';
import { ScrollService } from '../../core/services/scroll';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private readonly content = inject(ContentService);
  private readonly scroll = inject(ScrollService);

  readonly navLinks = this.content.navLinks;
  readonly bandName = this.content.band().name;
  readonly activeSectionId = this.scroll.activeSectionId;
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }

  go(sectionId: string): void {
    this.menuOpen.set(false);
    this.scroll.scrollTo(sectionId);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
