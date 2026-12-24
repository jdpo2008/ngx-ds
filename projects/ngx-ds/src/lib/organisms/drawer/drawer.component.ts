import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { LucideX as X } from '@lucide/angular';
import { IconButtonComponent } from '../../atoms/icon-button/icon-button.component';
import { setupEscapeClose } from '../../shared/escape-close';
import { setupOverlay } from '../../shared/overlay-stack';
import { FocusTrapDirective } from '../../directives/focus-trap/focus-trap.directive';
import { NGX_DS_LABELS } from '../../shared/labels';

let nextId = 0;

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

@Component({
  selector: 'ngx-ds-drawer',
  standalone: true,
  imports: [IconButtonComponent, FocusTrapDirective],
  templateUrl: './drawer.component.html',
  styleUrl: './drawer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerComponent {
  readonly i18n = inject(NGX_DS_LABELS);

  protected readonly icons = { X };
  readonly titleId = `ngx-drawer-title-${nextId++}`;

  // ── Inputs ───────────────────────────────────────────────────────────────
  readonly open = model<boolean>(false);
  readonly side = input<DrawerSide>('right');
  readonly size = input<DrawerSize>('md');
  readonly title = input<string>('');
  /** Shows the close button in the header. */
  readonly dismissible = input<boolean>(true);
  readonly closeOnBackdrop = input<boolean>(true);
  readonly closeOnEscape = input<boolean>(true);

  // ── Outputs ──────────────────────────────────────────────────────────────
  readonly closed = output<void>();

  // ── Derived ──────────────────────────────────────────────────────────────
  readonly panelClasses = computed(() => `drawer drawer--${this.side()} drawer--${this.size()}`);

  constructor() {
    const isTop = setupOverlay(this.open);
    setupEscapeClose(() => {
      if (this.open() && this.closeOnEscape() && isTop()) this.close();
    });
  }

  close(): void {
    this.open.set(false);
    this.closed.emit();
  }

  onBackdropClick(): void {
    if (this.closeOnBackdrop()) this.close();
  }

  /**
   * Overlay clicks, including those bubbling up from the panel. Returns nothing on purpose:
   * a template handler that returns `false` makes Angular call `preventDefault()`, which
   * would break labels, links and submit buttons inside the panel.
   */
  protected onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.onBackdropClick();
  }
}
