import { Injectable, signal } from '@angular/core';
import {
  BAND_INFO,
  BOOKING_DOCS,
  GALLERY_ITEMS,
  NAV_LINKS,
  RELEASES,
  SOCIAL_LINKS,
  TOUR_DATES,
} from '../../shared/data/band-content';

/**
 * Fuente única del contenido de la landing. Hoy sirve datos estáticos;
 * si mañana llegan de un CMS/API, solo cambia la implementación interna.
 */
@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly band = signal(BAND_INFO);
  readonly navLinks = signal(NAV_LINKS);
  readonly releases = signal(RELEASES);
  readonly tourDates = signal(TOUR_DATES);
  readonly bookingDocs = signal(BOOKING_DOCS);
  readonly galleryItems = signal(GALLERY_ITEMS);
  readonly socialLinks = signal(SOCIAL_LINKS);
}
