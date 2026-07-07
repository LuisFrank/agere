import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content';
import { Reveal } from '../../shared/directives/reveal';
import { SectionHeading } from '../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-bio',
  imports: [SectionHeading, Reveal],
  templateUrl: './bio.html',
  styleUrl: './bio.scss',
})
export class Bio {
  private readonly content = inject(ContentService);

  readonly band = this.content.band;
}
