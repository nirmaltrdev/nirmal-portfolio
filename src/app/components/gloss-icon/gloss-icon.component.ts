import { Component, input } from '@angular/core';

export type GlossShape = 'code' | 'db' | 'cloud' | 'cursor' | 'cube';

let nextId = 0;

/**
 * A glossy, iridescent "3D" icon drawn in SVG: an offset dark copy gives the extrusion,
 * a gradient gives the sheen, and a thin white stroke gives the highlight. Decorative only.
 */
@Component({
  selector: 'app-gloss-icon',
  standalone: true,
  templateUrl: './gloss-icon.component.html',
  styleUrls: ['./gloss-icon.component.css'],
  host: { 'aria-hidden': 'true' }
})
export class GlossIconComponent {
  readonly shape = input.required<GlossShape>();

  /** Unique gradient ids, so several icons can share a page. */
  private readonly uid = `gi${nextId++}`;
  readonly sheen = `${this.uid}-sheen`;
  readonly side = `${this.uid}-side`;
  readonly top = `${this.uid}-top`;
  readonly deep = `${this.uid}-deep`;

  url(id: string): string {
    return `url(#${id})`;
  }
}
