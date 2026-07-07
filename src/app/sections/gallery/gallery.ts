import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content';
import { Reveal } from '../../shared/directives/reveal';
import { SectionHeading } from '../../shared/ui/section-heading/section-heading';
import { RootsDecor } from '../../shared/ui/roots-decor/roots-decor';

@Component({
  selector: 'app-gallery',
  imports: [SectionHeading, Reveal, RootsDecor],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  private readonly content = inject(ContentService);

  readonly galleryItems = this.content.galleryItems;

  fragmentStyle(index: number): Record<string, string> {
    const rotate = (index % 2 === 0 ? -1 : 1) * (3 + (index % 3) * 2);
    return {
      '--fragment-rotate': `${rotate}deg`,
      '--float-amp': `${8 + (index % 3) * 3}px`,
      '--float-dur': `${6 + (index % 4)}s`,
      '--float-delay': `${(index % 5) * 0.4}s`,
    };
  }
}
