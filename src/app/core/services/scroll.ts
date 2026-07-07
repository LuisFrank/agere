import { Injectable, signal } from '@angular/core';

/**
 * Navegación por anclas + tracking de la sección visible, usado por el
 * navbar para resaltar el enlace activo mientras el usuario recorre la página.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  readonly activeSectionId = signal<string | null>(null);
  private observer?: IntersectionObserver;

  scrollTo(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  observeSections(sectionIds: string[]): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.observer?.disconnect();

    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          this.activeSectionId.set(visible.target.id);
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        this.observer.observe(el);
      }
    }
  }
}
