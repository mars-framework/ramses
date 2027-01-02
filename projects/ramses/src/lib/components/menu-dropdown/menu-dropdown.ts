import { afterRenderEffect, Component, computed, input, model, output, viewChild } from '@angular/core';
import { TCDKXOrigin, TCDKYOrigin, TMenuOrigin, TMenuPosition } from '../../types/types';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@angular/aria/menu';
import { CdkConnectedOverlay } from '@angular/cdk/overlay';
import { IMenuItem } from '../../types/interfaces';

export type TDropdownContent = IMenuItem | 'separator';

@Component({
  imports: [
    MenuTrigger,
    CdkConnectedOverlay,
    Menu,
    MenuContent,
    MenuItem
  ],
  selector: 'm-menu-dropdown',
  styleUrl: './menu-dropdown.scss',
  templateUrl: './menu-dropdown.html',
})
export class MenuDropdown {
  // Inputs
  menuItems = input<TDropdownContent[]>([]);
  menuPosition = input<TMenuPosition>('bottom');
  menuOrigin = input<TMenuOrigin>('start');
  disable = input<boolean>(false);

  // Model
  opened = model<boolean>(false);

  // Output
  selectedItem = output<string>();

  // Internal work
  menu = viewChild<Menu<string>>('menu');
  trigger = viewChild<MenuTrigger<any>>('trigger');

  offset: number = 3;
  originX = computed<TCDKXOrigin>(() => {
    if (this.menuPosition() == 'right') {
      return 'end';
    } else if (this.menuOrigin() == 'end' && (this.menuPosition() == 'bottom' || this.menuPosition() == 'top')) {
      return 'end';
    } else {
      return 'start';
    }
  });
  originY = computed<TCDKYOrigin>(() => {
    if (this.menuPosition() == 'bottom') {
      return 'bottom';
    } else if (this.menuOrigin() == 'end' && (this.menuPosition() == 'right' || this.menuPosition() == 'left')) {
      return 'bottom';
    } else {
      return 'top';
    }
  });
  overlayX = computed<TCDKXOrigin>(() => {
    if (this.menuPosition() == 'left') {
      return 'end';
    } else if (this.menuOrigin() == 'end' && (this.menuPosition() == 'bottom' || this.menuPosition() == 'top')) {
      return 'end';
    } else {
      return 'start';
    }
  });
  overlayY = computed<TCDKYOrigin>(() => {
    if (this.menuPosition() == 'top') {
      return 'bottom';
    } else if (this.menuOrigin() == 'end' && (this.menuPosition() == 'right' || this.menuPosition() == 'left')) {
      return 'bottom';
    } else {
      return 'top';
    }
  });
  offsetX = computed<number>(() => {
    switch (this.menuPosition()) {
      case "right": {
        return this.offset;
      }
      case "left": {
        return -this.offset;
      }
      default: {
        return 0;
      }
    }
  });
  offsetY = computed<number>(() => {
    switch (this.menuPosition()) {
      case "bottom": {
        return this.offset;
      }
      case "top": {
        return -this.offset;
      }
      default: {
        return 0;
      }
    }
  });

  constructor() {
    afterRenderEffect((): void => {
      this.opened.set(!!this.trigger()?.expanded());
    });
  }
}
