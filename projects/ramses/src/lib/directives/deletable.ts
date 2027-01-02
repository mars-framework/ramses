import { Directive, ElementRef, inject, input, OnInit, output, Renderer2 } from '@angular/core';

@Directive({
  selector: '[mDeletable]',
  host: {
    style: 'position: relative',
  }
})
export class Deletable implements OnInit {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  // Input
  deleteButtonTitle = input<string>('Supprimer');

  // Output
  delete = output<void>();

  private button: HTMLButtonElement | null = null;

  ngOnInit(): void {
    // Icon
    const icon: HTMLElement = this.renderer.createElement('i');
    icon.classList.add('bi', 'bi-x-lg');
    icon.setAttribute('aria-hidden', 'true');

    // Button
    this.button = this.renderer.createElement('button');
    this.button?.classList.add(
      'm-button', 'm-small', 'm-ico-button', 'm-critical', 'm-hovered-flying-element'
    );
    this.button?.setAttribute('aria-label', this.deleteButtonTitle());
    this.button!.title = this.deleteButtonTitle();
    this.renderer.appendChild(this.button, icon);

    // Event
    this.renderer.listen(this.button, 'click', (event: Event) => {
      event.stopPropagation();
      this.delete.emit();
    });

    this.renderer.appendChild(this.el.nativeElement, this.button);

    // Hover mechanic
    this.renderer.listen(this.el.nativeElement, 'mouseenter', () => this.show());
    this.renderer.listen(this.el.nativeElement, 'mouseleave', () => this.hide());

    this.renderer.listen(this.button, 'mouseenter', () => this.show());
    this.renderer.listen(this.button, 'mouseleave', () => this.hide());
  }

  private show(): void {
    if (!this.button) return;
    this.button.style.opacity = '1';
    this.button.style.pointerEvents = 'auto';
  }

  private hide(): void {
    if (!this.button) return;
    this.button.style.opacity = '0';
    this.button.style.pointerEvents = 'none';
  }
}
