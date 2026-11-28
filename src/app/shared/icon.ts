import { Component, Input } from '@angular/core';
import { ICONS } from './data';

@Component({
  selector: 'app-icon',
  template: `<svg viewBox="0 0 24 24" [attr.width]="size" [attr.height]="size" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path [attr.d]="d"></path></svg>`,
  styles: [':host{display:inline-flex}'],
})
export class Icon {
  @Input() size = 24;
  d = '';
  @Input() set name(v: string) { this.d = ICONS[v] ?? ''; }
}
