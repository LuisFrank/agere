import { Component, booleanAttribute, input } from '@angular/core';

/**
 * Divisor entre secciones con un borde irregular (roca/corteza rota) en
 * vez de una línea recta, ecoando la textura desgarrada del concepto visual.
 */
@Component({
  selector: 'app-organic-divider',
  templateUrl: './organic-divider.html',
  styleUrl: './organic-divider.scss',
  host: {
    '[class.divider--flip]': 'flip()',
    '[style.--divider-color]': 'color()',
  },
})
export class OrganicDivider {
  readonly color = input<string>('var(--bg-raised)');
  readonly flip = input(false, { transform: booleanAttribute });
}
