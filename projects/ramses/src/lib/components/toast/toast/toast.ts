import { Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import { Toasts } from '../../../services/toasts';
import { interval, takeWhile } from 'rxjs';

export type TToastPosition = 'no'|'n'|'ne'|'o'|'c'|'e'|'so'|'s'|'se';
export type TToastButtonType = 'primary'|'secondary'|'ghost';

export interface IToastButton {
  code: string|number;
  text: string;
  icon?: string;
  icoButton?: boolean;
  type?: TToastButtonType;
}

export interface IToast {
  id?: number;
  title: string;
  message?: string;
  icon?: string;
  buttons?: IToastButton[];
  duration?: number;
  closeWhenButtonPressed?: boolean;
}

@Component({
  imports: [],
  selector: 'm-toast',
  styleUrl: './toast.scss',
  templateUrl: './toast.html',
})
export class Toast implements OnInit {
  private readonly toastService: Toasts = inject(Toasts);

  // Inputs
  toastDatas = input.required<IToast>();
  position = input<TToastPosition>('se');

  // Output
  buttonPressed = output<string|number>();

  // Internal work
  // Closing
  isClosed = signal<boolean>(false);
  // Delay
  progress = signal<number>(0);
  hasDelay = signal<boolean>(false);
  remainingDelay = computed<number>(() =>
    (100-this.progress())*(this.toastDatas().duration ?? 1)/100
  );
  timeOut: number|undefined = undefined;
  // Animations
  enterAnim = computed<string>(() => {
    const prefix: string = "m-toast-enter-";
    if (['no', 'o', 'so'].includes(this.position())) {
      return prefix + 'west';
    } else if (['c', 's'].includes(this.position())) {
      return prefix + 'south';
    } else if (this.position() === 'n') {
      return prefix + 'north';
    } else {
      return prefix + 'east';
    }
  });
  exitAnim = computed<string>(() => {
    const prefix: string = "m-toast-exit-";
    if (['no', 'o', 'so'].includes(this.position())) {
      return prefix + 'west';
    } else if (['c', 's'].includes(this.position())) {
      return prefix + 'south';
    } else if (this.position() === 'n') {
      return prefix + 'north';
    } else {
      return prefix + 'east';
    }
  });

  ngOnInit(): void {
    const duration: number|undefined = this.toastDatas().duration;

    if (duration && duration > 0) {
      this.startProgressBar(duration);
    }
  }

  pressButton(buttonCode: string|number): void {
    this.buttonPressed.emit(buttonCode);
    if (this.toastDatas().closeWhenButtonPressed) {
      this.close();
    }
  }

  private startProgressBar(duration: number): void {
    this.hasDelay.set(true);
    const totalMs: number = duration*1000;
    const tickMs: number = 100;
    const totalTicks: number = totalMs/tickMs;
    let currentTick: number = 0;

    interval(tickMs).pipe(
      takeWhile(() => this.progress() < 100, true),
    ).subscribe(() => {
      currentTick++;
      const percentage: number = Math.round((currentTick / totalTicks) * 100);
      this.progress.set(percentage);
      if (this.progress() >= 100) {
        this.close();
      }
    });
  }

  protected close(): void {
    if (this.isClosed()) return;

    this.isClosed.set(true);
    this.timeOut = setTimeout(() => {
      clearTimeout(this.timeOut);
      this.toastService.closeToast(this.toastDatas().id ?? 0);
    }, 250);
  }
}
