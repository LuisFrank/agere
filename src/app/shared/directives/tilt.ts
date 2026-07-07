import { Directive, ElementRef, NgZone, OnDestroy, OnInit, inject, input } from '@angular/core';

/**
 * Inclina el host en 3D siguiendo el puntero, para dar sensación de volumen
 * a las piezas "objeto flotante". Se desactiva en pantallas táctiles, donde
 * no existe un cursor que seguir.
 */
@Directive({ selector: '[appTilt]' })
export class Tilt implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);

  readonly maxDeg = input(8);

  private readonly onMove = (event: PointerEvent): void => {
    const rect = this.el.nativeElement.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const deg = this.maxDeg();

    this.el.nativeElement.style.transform =
      `perspective(900px) rotateX(${(-py * deg).toFixed(2)}deg) rotateY(${(px * deg).toFixed(2)}deg)`;
  };

  private readonly onLeave = (): void => {
    this.el.nativeElement.style.transform = '';
  };

  ngOnInit(): void {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.el.nativeElement.addEventListener('pointermove', this.onMove);
      this.el.nativeElement.addEventListener('pointerleave', this.onLeave);
    });
  }

  ngOnDestroy(): void {
    this.el.nativeElement.removeEventListener('pointermove', this.onMove);
    this.el.nativeElement.removeEventListener('pointerleave', this.onLeave);
  }
}
