import { Component, afterNextRender, inject, signal } from '@angular/core';
import { ScrollService } from './core/services/scroll';
import { Navbar } from './layout/navbar/navbar';
import { Footer } from './layout/footer/footer';
import { Hero } from './sections/hero/hero';
import { Bio } from './sections/bio/bio';
import { Music } from './sections/music/music';
import { TourDates } from './sections/tour-dates/tour-dates';
import { Gallery } from './sections/gallery/gallery';
import { Contact } from './sections/contact/contact';
import { OrganicDivider } from './shared/ui/organic-divider/organic-divider';

const SECTION_IDS = ['hero', 'bio', 'music', 'tour', 'gallery', 'contact'];

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer, Hero, Bio, Music, TourDates, Gallery, Contact, OrganicDivider],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly scroll = inject(ScrollService);

  readonly splashVisible = signal(true);
  readonly splashHiding = signal(false);

  constructor() {
    afterNextRender(() => {
      this.scroll.observeSections(SECTION_IDS);

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        this.splashVisible.set(false);
        return;
      }

      document.body.style.overflow = 'hidden';
      setTimeout(() => this.splashHiding.set(true), 1200);
      setTimeout(() => {
        this.splashVisible.set(false);
        document.body.style.overflow = '';
      }, 1750);
    });
  }
}
