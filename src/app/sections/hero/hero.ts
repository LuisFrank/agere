import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content';
import { ScrollService } from '../../core/services/scroll';
import { Reveal } from '../../shared/directives/reveal';
import { Tilt } from '../../shared/directives/tilt';
import { RootsDecor } from '../../shared/ui/roots-decor/roots-decor';

const PARTICLE_COUNT = 22;

/** Ruido determinista (mismo índice → mismo valor) para no recalcular al azar en cada CD. */
function seeded(index: number, salt: number): number {
  const x = Math.sin(index * 999.7 + salt * 37.1) * 10000;
  return x - Math.floor(x);
}

@Component({
  selector: 'app-hero',
  imports: [Reveal, Tilt, RootsDecor],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  private readonly content = inject(ContentService);
  private readonly scroll = inject(ScrollService);

  readonly band = this.content.band;
  readonly particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => i);

  go(sectionId: string): void {
    this.scroll.scrollTo(sectionId);
  }

  particleStyle(index: number): Record<string, string> {
    const size = 2 + seeded(index, 1) * 4;
    const duration = 12 + seeded(index, 2) * 14;
    const delay = -seeded(index, 3) * duration;
    const drift = (seeded(index, 4) - 0.5) * 90;
    const left = seeded(index, 5) * 100;
    const warm = seeded(index, 6) > 0.55;

    return {
      '--size': `${size.toFixed(1)}px`,
      '--duration': `${duration.toFixed(1)}s`,
      '--delay': `${delay.toFixed(1)}s`,
      '--drift': `${drift.toFixed(0)}px`,
      left: `${left.toFixed(1)}%`,
      background: warm
        ? 'radial-gradient(circle, var(--glow-300), transparent 70%)'
        : 'radial-gradient(circle, var(--moss-300), transparent 70%)',
    };
  }
}
