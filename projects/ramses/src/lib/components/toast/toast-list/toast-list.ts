import { Component, inject, input, output } from '@angular/core';
import { Toasts } from '../../../services/toasts';
import { Toast, TToastPosition } from '../toast/toast';

export interface IToastButtonResponse {
  toastId: number;
  buttonCode: string|number;
}

@Component({
  imports: [
    Toast
  ],
  selector: 'm-toast-list',
  styleUrl: './toast-list.scss',
  templateUrl: './toast-list.html',
})
export class ToastList {
  private readonly toastService: Toasts = inject(Toasts);

  // Input
  toastPosition = input<TToastPosition>('se');

  // Output
  toastButtonPressed = output<IToastButtonResponse>();

  // Internal work
  toasts = this.toastService.toasts;
}
