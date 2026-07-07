import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/services/content';
import { TourDate } from '../../shared/models/content.model';
import { Reveal } from '../../shared/directives/reveal';
import { SectionHeading } from '../../shared/ui/section-heading/section-heading';

const STATUS_LABELS: Record<TourDate['status'], string> = {
  available: 'Entradas',
  soldout: 'Agotado',
  soon: 'Próximamente',
};

@Component({
  selector: 'app-tour-dates',
  imports: [SectionHeading, Reveal],
  templateUrl: './tour-dates.html',
  styleUrl: './tour-dates.scss',
})
export class TourDates {
  private readonly content = inject(ContentService);

  readonly tourDates = this.content.tourDates;
  readonly bookingDocs = this.content.bookingDocs;

  statusLabel(status: TourDate['status']): string {
    return STATUS_LABELS[status];
  }
}
