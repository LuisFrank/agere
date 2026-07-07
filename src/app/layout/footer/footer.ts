import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content';
import { ScrollService } from '../../core/services/scroll';
import { RootsDecor } from '../../shared/ui/roots-decor/roots-decor';

@Component({
  selector: 'app-footer',
  imports: [RootsDecor],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  private readonly content = inject(ContentService);
  private readonly scroll = inject(ScrollService);

  readonly band = this.content.band;
  readonly navLinks = this.content.navLinks;
  readonly socialLinks = this.content.socialLinks;
  readonly year = new Date().getFullYear();

  goTop(): void {
    this.scroll.scrollTo('hero');
  }
}
