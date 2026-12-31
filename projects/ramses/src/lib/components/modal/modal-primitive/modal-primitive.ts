import { Component, debounced, effect, input, linkedSignal, output, signal} from '@angular/core';

@Component({
  imports: [],
  selector: 'm-modal-primitive',
  styleUrl: './modal-primitive.scss',
  templateUrl: './modal-primitive.html',
})
export class ModalPrimitive {
  // Inputs
  windowTitle = input<string>('Window');

  closeDemand = input<boolean>(false);

  enableCloseConfirmation = input<boolean>(false);
  confirmationPopupTitle = input<string>('Confirmation');

  // Output
  windowClosed = output();

  // Internal work
  isShown = signal<boolean>(true);
  isShownDebounced = debounced(this.isShown, 300);

  isConfirmPopupShown = signal<boolean>(false);
  closingConfirmation = signal<boolean>(false);
  closeConfirmPopupDemand = linkedSignal<boolean>(() => !this.isConfirmPopupShown());

  constructor() {
    effect((): void => {
      if (!this.isShownDebounced.value()) {
        this.windowClosed.emit();
      }
      if (this.closeDemand()) {
        this.close();
      }
    });
  }

  close(): void {
    if (this.enableCloseConfirmation()) {
      if (!this.closingConfirmation()) {
        this.isConfirmPopupShown.set(true);
      } else {
        this.isShown.set(false);
      }
    } else {
      this.isShown.set(false);
    }
  }

  confirmClosing(): void {
    this.closingConfirmation.set(true);
    this.isConfirmPopupShown.set(false);
    this.close();
  }
}
