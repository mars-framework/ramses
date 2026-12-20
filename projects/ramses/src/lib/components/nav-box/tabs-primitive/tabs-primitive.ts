import { Component, input, model } from '@angular/core';
import { IPage } from '../../../types/interfaces';

@Component({
  imports: [],
  selector: 'm-tabs-primitive',
  styleUrl: './tabs-primitive.scss',
  templateUrl: './tabs-primitive.html',
})
export class TabsPrimitive {
  // Input
  options = input.required<IPage[]>();

  // Model
  selectedOption = model.required<string>();

  focusFirst(index: number = 0): void {
    if (!this.options()[index].disabled) {
      const firstTab: HTMLElement|null = document.getElementById(`tab-${index}`);
      if (firstTab != null) {
        firstTab.focus();
        this.selectedOption.set(this.options()[index].code);
      }
    } else {
      this.focusFirst(index + 1);
    }
  }

  focusLast(index: number = this.options().length - 1): void {
    if (!this.options()[index].disabled) {
      const firstTab: HTMLElement|null = document.getElementById(`tab-${index}`);
      if (firstTab != null) {
        firstTab.focus();
        this.selectedOption.set(this.options()[index].code);
      }
    } else {
      this.focusFirst(index - 1);
    }
  }

  focusNext(index: number): void {
    if (index < this.options().length - 1) {
      index++;
    } else {
      index = 0;
    }
    if (!this.options()[index].disabled) {
      const nextFilter: HTMLElement|null = document.getElementById(`tab-${index}`);
      if (nextFilter != null) {
        nextFilter.focus();
        this.selectedOption.set(this.options()[index].code);
      }
    } else {
      this.focusNext(index);
    }
  }

  focusPrevious(index: number): void {
    if (index > 0) {
      index--;
    } else {
      index = this.options().length - 1;
    }
    if (!this.options()[index].disabled) {
      const previousFilter: HTMLElement|null = document.getElementById(`tab-${index}`);
      if (previousFilter != null) {
        previousFilter.focus();
        this.selectedOption.set(this.options()[index].code);
      }
    } else {
      this.focusPrevious(index);
    }
  }

  selectTab(tab: IPage): void {
    if (!tab.disabled) {
      this.selectedOption.set(tab.code);
    }
  }
}
