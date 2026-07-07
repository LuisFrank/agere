import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content';
import { Reveal } from '../../shared/directives/reveal';
import { SectionHeading } from '../../shared/ui/section-heading/section-heading';
import { RootsDecor } from '../../shared/ui/roots-decor/roots-decor';

@Component({
  selector: 'app-music',
  imports: [SectionHeading, Reveal, RootsDecor],
  templateUrl: './music.html',
  styleUrl: './music.scss',
})
export class Music {
  private readonly content = inject(ContentService);

  readonly releases = this.content.releases;
}
