import { Component, input } from '@angular/core';
import { Reveal } from '../../directives/reveal';

/**
 * Trazo de raíces en SVG, apoyado en el borde izquierdo o derecho de una
 * sección. Se "dibuja" (stroke-dashoffset) al entrar en el viewport, vía
 * [appReveal]. Puramente vectorial: sin peso de imagen ni video.
 */
@Component({
  selector: 'app-roots-decor',
  imports: [Reveal],
  templateUrl: './roots-decor.html',
  styleUrl: './roots-decor.scss',
  host: {
    class: 'roots-decor',
    '[class.roots-decor--left]': "side() === 'left'",
    '[class.roots-decor--right]': "side() === 'right'",
    '[class.roots-decor--drift]': "motion() === 'drift'",
    '[class.roots-decor--parallax]': "motion() === 'parallax'",
  },
})
export class RootsDecor {
  readonly side = input<'left' | 'right'>('left');

  /**
   * static: solo el dibujado inicial al revelarse.
   * drift: vaivén continuo tipo viento (misma curva que .drift).
   * parallax: se desplaza a otra velocidad que el resto del scroll,
   * dando sensación de profundidad (misma técnica que hero__glow).
   */
  readonly motion = input<'static' | 'drift' | 'parallax'>('static');
}
